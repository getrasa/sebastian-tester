import { Page } from "playwright";

export interface SubredditAbout {
  title: string;
  description: string;
}

export async function extractSubredditAbout(
  page: Page,
  subreddit: string
): Promise<SubredditAbout> {
  const url = `https://www.reddit.com/r/${subreddit}/about`;
  await page.goto(url, { waitUntil: "domcontentloaded" });

  // Wait for the community info section to load using role selector
  const communityInfo = page.getByRole("complementary", {
    name: "Community information",
  });
  await communityInfo.waitFor({ state: "visible" });

  // Wait for the "About community" heading to ensure content is loaded
  const aboutHeading = communityInfo.getByRole("heading", {
    name: "About community",
    level: 2,
  });
  await aboutHeading.waitFor({ state: "visible" });

  // The title and description are in the div following the "About community" heading
  // Structure: h2[About community] > sibling div > div[title], div[description]
  const aboutSection = communityInfo.locator("h2", { hasText: "About community" }).locator("..").locator("> div").first();

  // Get all direct children divs - first is title, second is description
  const title = await aboutSection.locator("> div").first().textContent();
  const description = await aboutSection.locator("> div").nth(1).textContent();

  return {
    title: title?.trim() || "",
    description: description?.trim() || "",
  };
}
