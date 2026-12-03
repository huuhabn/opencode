import { env } from "cloudflare:workers"
import { setRuntimeDatabaseUrl } from "@opencode/data-core/database"

const hyperdrive = (env as { HYPERDRIVE?: { connectionString: string } }).HYPERDRIVE

if (hyperdrive) setRuntimeDatabaseUrl(hyperdrive.connectionString)
