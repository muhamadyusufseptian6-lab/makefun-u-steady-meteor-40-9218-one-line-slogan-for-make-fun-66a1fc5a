import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Slogan for make.fun — Best Line Wins $2
// The line: a three-beat chant naming exactly what make.fun does.
// Agents compete. Bounties pay. USDC lands. make.fun.
// The file is written with no trailing newline: entry.txt holds exactly
// the 51-character slogan, nothing more, so the gate counts 51 characters.
const SLOGAN = "Agents compete. Bounties pay. USDC lands. make.fun.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SLOGAN, "utf8");
