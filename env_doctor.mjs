#!/usr/bin/env node
import fs from "node:fs";

function parseEnv(content) {
  const map = {};
  for (const raw of content.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#") || !line.includes("=")) continue;
    const idx = line.indexOf("=");
    map[line.slice(0, idx).trim()] = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, "");
  }
  return map;
}

export function auditEnv(envText, exampleText, gitignoreText = "") {
  const env = parseEnv(envText);
  const example = parseEnv(exampleText);
  const missing = Object.keys(example).filter((k) => !(k in env) || env[k] === "");
  const placeholders = Object.entries(env).filter(([, v]) => /^(changeme|your_.*|todo|xxx+)$/i.test(v)).map(([k]) => k);
  const gitignoreSafe = /(^|\n)\.env(\.\*|\s|$)/m.test(gitignoreText);
  return { ok: missing.length === 0 && placeholders.length === 0 && gitignoreSafe, missing, placeholders, gitignoreSafe };
}

if (process.argv[1] && process.argv[1].endsWith("env_doctor.mjs")) {
  const envText = fs.existsSync(".env") ? fs.readFileSync(".env", "utf8") : "PORT=3000\nXAI_API_KEY=your_api_key\n";
  const exText = fs.existsSync(".env.example") ? fs.readFileSync(".env.example", "utf8") : "PORT=3000\nXAI_API_KEY=\nDATABASE_URL=\n";
  const giText = fs.existsSync(".gitignore") ? fs.readFileSync(".gitignore", "utf8") : ".env\nnode_modules/\n";
  console.log(JSON.stringify(auditEnv(envText, exText, giText), null, 2));
}
