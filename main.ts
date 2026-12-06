import { writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I set the cache TTL to zero so it would refresh faster; 40,000 users refreshed the database all at once.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
