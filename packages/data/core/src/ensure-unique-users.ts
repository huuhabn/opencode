import { neon } from "@neondatabase/serverless"
import { Resource } from "./resource"

const tables = ["geo_stat", "model_stat", "provider_stat"] as const
const checkOnly = process.argv.includes("--check")

const sql = neon(databaseUrl())

const missing = await tables.reduce<Promise<(typeof tables)[number][]>>(async (promise, table) => {
  const result = await promise
  if (await hasUniqueUsersColumn(table)) {
    console.log(`unique_users column already exists on ${table}`)
    return result
  }
  return [...result, table]
}, Promise.resolve([]))

if (missing.length === 0) {
  console.log("unique_users columns complete")
  process.exit(0)
}

if (checkOnly) {
  console.log(`unique_users columns missing on ${missing.join(", ")}`)
  process.exit(1)
}

await missing.reduce((promise, table) => promise.then(() => addUniqueUsersColumn(table)), Promise.resolve())

function databaseUrl() {
  return process.env.DATABASE_URL ?? Resource.DataDatabase.url
}

async function hasUniqueUsersColumn(table: (typeof tables)[number]) {
  const result = (await sql.query(
    "SELECT column_name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = $1 AND column_name = 'unique_users'",
    [table],
  )) as { column_name: string }[]

  return result.length > 0
}

async function addUniqueUsersColumn(table: (typeof tables)[number]) {
  await sql.query(`ALTER TABLE "${table}" ADD COLUMN "unique_users" bigint NOT NULL DEFAULT 0`)
  console.log(`added unique_users column to ${table}`)
}
