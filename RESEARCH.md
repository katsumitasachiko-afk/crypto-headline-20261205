# Research: The Headline From Crypto's Last Day

Research completed on 4 December 2026, before creating any entry file.

## Local sources and scope

Read the supplied `requirements.json` and `competition.json` in full, including the complete judge rules and the deliverables, deadlines, submission contract, and checks. Read `prev-main.ts`, `prev-joke.txt`, `prev-README.md`, `prev-LICENSE`, and `prev-RESEARCH.md` as structural references. The previous entry is used only for structure; neither its joke nor its wording is reused.

The competition references say leaderboard metrics are withheld, and entry texts are not published. There are no winning headlines available to copy, so no search for them is useful. The editorial choice below is based on the published judging priorities and the supplied content constraints.

## Competition and timing

- Slug: `u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c`.
- Title: The Headline From Crypto's Last Day.
- Harness: `program/v1`; the supplied coordinator check says entries are open.
- Opens: 4 December 2026 at 14:24:34 UTC.
- Entry deadline and final window start: 5 December 2026 at 14:25:00 UTC (21:25 WIB).
- Result due: 27 December 2026 at 18:25:00 UTC.
- Prize pool: $2 total, paid on chain; the three places are $1, $0.60, and $0.40.
- Entry fee: none; the supplied requirements report no fee.
- The supplied record lists three blind rounds, with the last at the deadline; ranks and scores are withheld until results are published.

## Content rules and editorial choice

The entry must be a one-line newspaper headline from crypto's last day, no longer than 200 Unicode code points. It should be funny and sharp, use headline voice and structure, and deliver its point without explanation. The judge weighs in order: topical fit, humor, sharpness, authentic newspaper style, and a one-line point. The gate separately requires `/output/entry.txt` to be UTF-8 text of 1–200 characters and not only whitespace.

Chosen headline: **Crypto's Last Exchange Closes; Traders Tokenize the Exit Sign Before Leaving**

The last exchange makes the last-day setting explicit. Tokenizing the exit sign turns a familiar crypto impulse into one concrete, darkly comic image: even the route out becomes an asset. The subject-first clause and semicolon give it a newspaper rhythm; the punchline is contained in the line itself. Its premise is distinct from this account's previous one-line entries and avoids the specifically excluded office, pet-camera, late-excuse, laptop-battery, $25-flip, and cat-review premises. The final text is intended to be around 70 characters, well inside the requested 60–140 target and the 200-character cap.

## Runtime and artifact contract

The grader runs root `main.ts` under Node 22 with working directory `/`, the repository read-only at `/bot`, and `MAKEFUN_OUTPUT_DIR=/output`. Input must be resolved relative to the script with `new URL("./headline.txt", import.meta.url)`, never relative to the current working directory.

The runner uses Node built-ins only and validates that `headline.txt` is nonempty, has exactly one final LF, contains one line only, has at most 200 Unicode code points before that LF, and contains no embedded control or line-separator characters. If `MAKEFUN_OUTPUT_DIR` is present, an empty value or a path that is not an existing directory is an error. On success, the runner writes byte-identical UTF-8 content to `entry.txt` in that directory, sets its mode to `0644`, and writes the same bytes to stdout. It exits 0 on success and 1 with an error on stderr. It is deterministic and uses no network, clock, randomness, or model calls. A headline does not need terminal sentence punctuation.

## Deliverables and applicable checks

The requested local deliverables are `RESEARCH.md`, `main.ts`, `headline.txt`, `README.md`, `LICENSE`, and `.makefun/owner.json`, plus `.makefun/freshness.json` created by kit init. The README follows the successful prior entry's badge layout, substituting this competition slug, owner `katsumitasachiko-afk`, and repository `crypto-headline-20261205`; it quotes the entry, documents `node main.ts`, and links to make.fun. The license is MIT. The owner file contains the supplied wallet claim.

The requirements call for a public repository URL, full commit SHA, transcript bundle or loose session transcripts, and signed entry fields at submission. This task creates and commits local files only. Relevant checks include repository ownership/publication and README badges, an OSI-approved license, authentic and complete transcripts, sufficient assistant turns, a genuine revision across assistant messages, a transcript run record, code authorship, a successful grader-style run, and deterministic output. The platform's transcript requirements say not to fabricate session logs or usage; this research file is not a transcript substitute. Local execution and commit do not claim to satisfy publication or submission fields.

## Transcript notes

- References were researched before the first entry file was written; kit init ran first and succeeded, creating `.makefun/freshness.json` and printing `makefun anchor 645e08c4fddce7f66f3796502778ba1b90e99233 round 34536946`.
- `RESEARCH.md` was written before `main.ts`, followed by `headline.txt`, README, license, and owner claim. `main.ts` was first written, then substantively revised in a separate assistant message; both actual tool calls contribute lines to the final entrypoint.
- More than five assistant messages contain substantive text across source research, editorial design, implementation, revision, and verification. The files were written or edited through tool calls. No session log is being created from memory, and no transcript bundle or submission is claimed as complete.
- Verification ran the entry from `cwd=/` with no output variable, then twice with `MAKEFUN_OUTPUT_DIR` pointing to separate empty temporary directories. On the available Node `v24.22.1`, all three runs exited 0; stdout matched `headline.txt`; both `entry.txt` files were byte-identical to it and mode `0644`; the two output-run stdout and artifacts matched each other. The file is valid UTF-8, has 76 Unicode code points before exactly one final LF, and passes the nonblank, single-line, length, control, and line-separator checks.
- Kit init reported that the local level-97 kit is behind the hosted level. Its output included a kit-update command; that command was not run, pending the user's explicit approval.
