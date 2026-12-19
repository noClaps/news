/// @ts-check
import storyIds from "https://hacker-news.firebaseio.com/v0/newstories.json" with { type: "json" };

const BLOCKLIST = ["news.ycombinator.com"];
const stories = storyIds.map((storyId) =>
  fetch(`https://hacker-news.firebaseio.com/v0/item/${storyId}.json`).then(
    (r) => r.json(),
  ),
);

const mainElement = document.querySelector("main");
if (!mainElement) throw "Main element not found";
for await (const story of stories) {
  if (story.type !== "story" || !story.url) continue;
  const hostname = new URL(story.url).hostname;
  if (BLOCKLIST.includes(hostname)) continue;

  const a = document.createElement("a");
  a.href = story.url;
  a.target = "_blank";

  const span = document.createElement("span");
  span.className = "dim";
  span.textContent = `(${hostname})`;

  a.append(`${story.title} `, span);
  mainElement.append(a, document.createElement("hr"));
}
