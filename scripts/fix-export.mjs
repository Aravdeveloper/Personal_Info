// On Windows, Next.js writes prefetch data as "__next.a/b.txt" while the browser requests "__next.a.b.txt".
// Copy those files to the requested names. On Linux and macOS there is nothing to do.
import { cp, readdir } from "node:fs/promises";
import { join, sep } from "node:path";

const out = join(import.meta.dirname, "..", "out");
for (const file of await readdir(out, { recursive: true })) {
  const parts = file.split(sep);
  const at = parts.findIndex((p) => p.startsWith("__next."));
  if (at < 0 || at === parts.length - 1 || !file.endsWith(".txt")) continue;
  await cp(join(out, file), join(out, ...parts.slice(0, at), parts.slice(at).join(".")));
}
