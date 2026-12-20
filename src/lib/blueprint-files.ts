import { readFile } from "node:fs/promises";
import path from "node:path";
import { BLUEPRINT_FILES, type BlueprintFileKey } from "@/lib/blueprint";

export function blueprintPrivateDir() {
  return path.join(process.cwd(), "private", "blueprint");
}

export function blueprintFilePath(file: BlueprintFileKey) {
  return path.join(blueprintPrivateDir(), BLUEPRINT_FILES[file].filename);
}

export async function readBlueprintFile(file: BlueprintFileKey) {
  return readFile(blueprintFilePath(file));
}
