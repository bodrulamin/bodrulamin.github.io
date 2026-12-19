import { execFileSync } from "node:child_process";

const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" }).trim();

/**
 * Date of the last commit that touched any of these files, for the sitemap.
 * Undefined when git cannot say (no repository, or a shallow clone, where
 * every file looks as new as the latest commit): no date beats a wrong one.
 * The deploy workflow checks out the full history for this.
 */
export function lastModified(...files: string[]): Date | undefined {
  try {
    if (git("rev-parse", "--is-shallow-repository") !== "false") return undefined;
    const iso = git("log", "-1", "--format=%cI", "--", ...files);
    return iso ? new Date(iso) : undefined;
  } catch {
    return undefined;
  }
}
