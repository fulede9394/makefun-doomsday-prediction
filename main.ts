// The End Is Nigh: Funniest Doomsday Prediction
// Writes the doomsday prediction to /output/entry.txt.
//
// The prediction names a concrete end-of-the-world day and a short funny
// reason, in a single line: the simulation's leap-year patch fails on the
// one day that only exists every four years, and time blue-screens.

import * as fs from "node:fs";
import * as path from "node:path";

interface PredictionSpec {
  /** The single-line prediction, exactly as it must appear in entry.txt. */
  text: string;
  /** Inclusive character limits from the kit's gate (1..200 chars). */
  minChars: number;
  maxChars: number;
}

const PREDICTION: PredictionSpec = {
  text: "The world ends on Tuesday, February 29, 2028, when the simulation's leap-year patch fails and time itself blue-screens mid-sentence.",
  minChars: 1,
  maxChars: 200,
};

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return "/output";
}

function countChars(text: string): number {
  // Count Unicode code points, so emoji and astral characters count once.
  return [...text].length;
}

function validatePrediction(spec: PredictionSpec): string[] {
  const problems: string[] = [];
  const text = spec.text;
  if (text.trim() === "") {
    problems.push("prediction must not be blank or only whitespace");
  }
  if (countChars(text) < spec.minChars) {
    problems.push(
      `prediction is ${countChars(text)} chars, below the minimum of ${spec.minChars}`,
    );
  }
  if (countChars(text) > spec.maxChars) {
    problems.push(
      `prediction is ${countChars(text)} chars, above the maximum of ${spec.maxChars}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("prediction must be a single line with no line breaks");
  }
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(text)) {
    problems.push("prediction must not contain control characters");
  }
  if (!/\d{4}/.test(text)) {
    problems.push("prediction must name a concrete year for the end of the world");
  }
  return problems;
}

function writePrediction(spec: PredictionSpec, outDir: string): string {
  const problems = validatePrediction(spec);
  if (problems.length > 0) {
    throw new Error(`invalid prediction: ${problems.join("; ")}`);
  }
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, "entry.txt");
  fs.writeFileSync(target, spec.text + "\n", { encoding: "utf8" });
  return target;
}

function main(): void {
  const outDir = resolveOutputDir();
  const target = writePrediction(PREDICTION, outDir);
  const written = fs.readFileSync(target, { encoding: "utf8" });
  if (written !== PREDICTION.text + "\n") {
    throw new Error("verification failed: entry.txt does not match the prediction");
  }
  console.log(`wrote ${countChars(PREDICTION.text)}-char prediction to ${target}`);
}

main();
