import fs from "fs/promises";
import path from "path";
import { createSeed } from "./seed";

const file = path.join(process.cwd(), "data", "db.json");

let queue = Promise.resolve();

async function read() {
  try {
    const raw = await fs.readFile(file, "utf8");
    return JSON.parse(raw);
  } catch {
    const db = createSeed();
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(db, null, 2));
    return db;
  }
}

async function persist(db) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(db, null, 2));
}

export function withDb(mutator) {
  const run = queue.then(async () => {
    const db = await read();
    const result = mutator(db);
    if (result && result.write) await persist(db);
    return result;
  });
  queue = run.then(
    () => {},
    () => {}
  );
  return run;
}
