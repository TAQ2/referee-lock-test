// The referee: lints every app with this package's biome.json, then runs
// every app's tests. This package owns `check`; apps do not define their own.
const apps = new URL("../../apps", import.meta.url).pathname;

function run(cmd: string[], cwd: string): void {
  console.error(`$ ${cmd.join(" ")}  (in ${cwd})`);
  const res = Bun.spawnSync(cmd, { cwd, stdout: "inherit", stderr: "inherit" });
  if (res.exitCode !== 0) process.exit(res.exitCode ?? 1);
}

run(["bunx", "biome", "lint", "--config-path=biome.json", "--error-on-warnings", apps], import.meta.dir);
run(["bun", "test"], apps);
