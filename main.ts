// The One Percent Excuse — a laptop files its grievance at 1%.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const grievance =
  "Forty-seven tabs, three video calls, zero breaks — at 1% I'm not dying, I'm unionizing.";

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${grievance}\n`, "utf8");
console.log(`filed the grievance (${grievance.length} chars)`);
