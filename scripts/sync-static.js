import { copyFile, mkdir, readFile, readdir, unlink, writeFile } from "node:fs/promises";

const assetsDirectory = new URL("../assets/", import.meta.url);
const builtAssetsDirectory = new URL("../dist/assets/", import.meta.url);
const generatedAsset = /^index-.*\.(css|js)$/;

await mkdir(assetsDirectory, { recursive: true });

for (const file of await readdir(assetsDirectory)) {
  if (generatedAsset.test(file)) {
    await unlink(new URL(file, assetsDirectory));
  }
}

for (const file of await readdir(builtAssetsDirectory)) {
  if (generatedAsset.test(file)) {
    await copyFile(new URL(file, builtAssetsDirectory), new URL(file, assetsDirectory));
  }
}

const html = (await readFile(new URL("../dist/app.html", import.meta.url), "utf8")).replace(/\r\n/g, "\n");

await writeFile(new URL("../dist/index.html", import.meta.url), html, "utf8");
await writeFile(new URL("../index.html", import.meta.url), html, "utf8");
