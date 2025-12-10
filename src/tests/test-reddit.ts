import { chromium } from "playwright";
import { extractSubredditAbout } from "../actions/extract-subreddit-about.action";

async function main() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  });
  const page = await context.newPage();

  try {
    console.log("Extracting subreddit info for r/programming...");
    const result = await extractSubredditAbout(page, "programming");

    console.log("Result:");
    console.log(`  Title: ${result.title}`);
    console.log(`  Description: ${result.description}`);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await browser.close();
  }
}

main();
