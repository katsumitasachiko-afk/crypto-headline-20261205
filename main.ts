import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

try {
  const source = readFileSync(new URL("./headline.txt", import.meta.url), "utf8");

  if (!source.endsWith("\n")) {
    throw new Error("headline.txt must end with exactly one final LF.");
  }

  const headline = source.slice(0, -1);

  if (
    headline.trim().length === 0 ||
    [...headline].length > 200 ||
    /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(headline)
  ) {
    throw new Error(
      "headline.txt must contain one nonempty line of at most 200 characters, with no embedded controls or line separators.",
    );
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;

  if (outputDirectory !== undefined) {
    if (outputDirectory.length === 0) {
      throw new Error("MAKEFUN_OUTPUT_DIR is set but empty.");
    }

    if (!statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }

    const outputPath = join(outputDirectory, "entry.txt");
    writeFileSync(outputPath, source, "utf8");
    chmodSync(outputPath, 0o644);
  }

  process.stdout.write(source);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce the headline: ${detail}\n`);
  process.exitCode = 1;
}
