import getReadingTime from "reading-time";
import { defineMdastPlugin } from "satteri";

export const mdastReadingTimePlugin = defineMdastPlugin({
  name: "mdast-reading-time",
  after(root, context) {
    const textOnPage = context.textContent(root);
    const readingTime = getReadingTime(textOnPage);

    if (context.data.astro !== undefined) {
      // readingTime.text gives something like "3 min read"
      context.data.astro.frontmatter.minutesRead = readingTime.text;
    }
  },
});