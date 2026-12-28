import { getGithubLastEdit } from "fumadocs-core/content/github";

/**
 * The date a docs page was last changed, or undefined when GitHub can't tell us.
 * The date is optional on the page, so a failed request must not fail the build.
 */
export async function getLastEdit(pagePath: string): Promise<Date | undefined> {
  const token = process.env.GITHUB_TOKEN;

  try {
    const time = await getGithubLastEdit({
      owner: "TernSecure",
      repo: "web",
      path: `content/docs/${pagePath}`,
      // Optional: GitHub allows far more requests with a token
      token: token ? `Bearer ${token}` : undefined,
      options: { signal: AbortSignal.timeout(5000) },
    });
    return time ?? undefined;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.warn(
      `No "last updated" date for ${pagePath}: ${reason.replace(/\s+/g, " ")}`
    );
    return undefined;
  }
}
