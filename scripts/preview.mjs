// O Wrangler resolve arquivos de ambiente em relação ao wrangler.json gerado.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const config = resolve(".output/server/wrangler.json");
if (!existsSync(config) || !process.env.npm_execpath) {
  console.error("Execute npm run build e depois npm run preview na raiz do projeto.");
  process.exit(1);
}
const result = spawnSync(
  process.execPath,
  [
    process.env.npm_execpath,
    "exec",
    "--yes",
    "--",
    "wrangler@4.176.0",
    "dev",
    "--local",
    "--ip",
    "127.0.0.1",
    "--port",
    "4219",
    "--config",
    config,
    "--env-file",
    resolve(".env"),
  ],
  { stdio: "inherit", env: { ...process.env, WRANGLER_SEND_METRICS: "false" } },
);
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
