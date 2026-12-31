import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";

// Markdown tweaks for the static site:
// - rewrites relative CONTRIBUTING.md links so they resolve to /contributing/
//   while still working on GitHub;
// - drops the README logo paragraph, since the site header already shows it.
function transformContent() {
  return (tree) => {
    const visit = (node) => {
      if (
        node.type === "element" &&
        node.tagName === "a" &&
        typeof node.properties?.href === "string" &&
        node.properties.href.startsWith("CONTRIBUTING.md")
      ) {
        node.properties.href =
          "contributing/" +
          node.properties.href.slice("CONTRIBUTING.md".length);
      }
      if (Array.isArray(node.children)) {
        node.children.forEach(visit);
      }
    };
    visit(tree);

    if (Array.isArray(tree.children)) {
      tree.children = tree.children.filter((node) => {
        if (node.type !== "element" || node.tagName !== "p") return true;
        const isLogo = (node.children || []).some(
          (child) =>
            child.type === "element" &&
            child.tagName === "img" &&
            typeof child.properties?.alt === "string" &&
            child.properties.alt.toLowerCase().includes("logo"),
        );
        return !isLogo;
      });
    }
  };
}

// https://astro.build/config
export default defineConfig({
  site: "https://edinei.dev/project/awesome-minimalist",
  base: "/project/awesome-minimalist",
  markdown: {
    processor: unified({ rehypePlugins: [transformContent] }),
  },
});
