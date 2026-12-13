import { execFileSync } from "node:child_process";

if (process.platform === "win32") {
  const npmCli = process.env.npm_execpath;

  if (npmCli) {
    execFileSync(process.execPath, [npmCli, "run", "cache:setup"], {
      stdio: "inherit",
    });
  } else {
    execFileSync(process.env.ComSpec ?? "cmd.exe", [
      "/d",
      "/s",
      "/c",
      "npm run cache:setup",
    ], {
      stdio: "inherit",
    });
  }
}
