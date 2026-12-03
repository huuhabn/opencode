import postgres from "postgres"
import { drizzle } from "drizzle-orm/postgres-js"
import { Config, ConfigProvider, Effect, Layer, Option, Schema } from "effect"
import * as Context from "effect/Context"
import { Resource } from "./resource"

export const DatabaseUrl = Schema.NonEmptyString.pipe(Schema.brand("DatabaseUrl"))
export type DatabaseUrl = typeof DatabaseUrl.Type

export class DatabaseSettings extends Schema.Class<DatabaseSettings>("DatabaseSettings")({
  url: DatabaseUrl,
}) {}

const decodeDatabaseSettings = Schema.decodeUnknownSync(DatabaseSettings)

let runtimeDatabaseUrl: string | undefined

export function setRuntimeDatabaseUrl(url: string) {
  runtimeDatabaseUrl = url
}

export function getRuntimeDatabaseUrl() {
  return runtimeDatabaseUrl ?? process.env.DATABASE_URL ?? Resource.DataDatabase.url
}

const config = Config.all({
  // Read the linked database lazily, so importing this module in a Worker does not
  // touch bindings at module scope.
  url: Config.NonEmptyString("DATABASE_URL").pipe(
    Config.option,
    Config.map(Option.getOrElse(getRuntimeDatabaseUrl)),
  ),
}).pipe(Config.map(decodeDatabaseSettings))

export class DatabaseConfig extends Context.Service<DatabaseConfig, DatabaseSettings>()(
  "@opencode/data/DatabaseConfig",
) {
  static readonly config = config
  static readonly layer: Layer.Layer<DatabaseConfig, never, never> = Layer.effect(
    DatabaseConfig,
    config.parse(ConfigProvider.fromEnv()).pipe(Effect.orDie),
  )
}

function makeDrizzle(settings: DatabaseSettings) {
  return drizzle({ client: postgres(settings.url) })
}

export type Drizzle = ReturnType<typeof makeDrizzle>

export class DrizzleClient extends Context.Service<DrizzleClient, Drizzle>()("@opencode/data/DrizzleClient") {
  static readonly layer: Layer.Layer<DrizzleClient, never, DatabaseConfig> = Layer.effect(
    DrizzleClient,
    Effect.map(DatabaseConfig, makeDrizzle),
  )
}

export class DatabaseError extends Error {
  readonly _tag = "DatabaseError"

  constructor(input: { cause: unknown }) {
    const reason = rootCause(input.cause)
    super(reason instanceof Error ? `Database operation failed: ${reason.toString()}` : "Database operation failed", {
      cause: input.cause,
    })
    this.name = "DatabaseError"
  }

  static make(input: { cause: unknown }) {
    return new DatabaseError(input)
  }
}

// Drizzle wraps the driver's error in one whose message holds the whole query and
// its parameters, which for an upsert chunk is hundreds of rows. Name the driver's error.
function rootCause(cause: unknown): unknown {
  return cause instanceof Error && cause.cause !== undefined ? rootCause(cause.cause) : cause
}

export const catchDbError = Effect.mapError((cause) => DatabaseError.make({ cause }))

export const layer = Layer.mergeAll(DatabaseConfig.layer, DrizzleClient.layer.pipe(Layer.provide(DatabaseConfig.layer)))
