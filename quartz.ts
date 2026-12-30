import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"

const config = await loadQuartzConfig()

// On a first visit the explorer in the sidebar scrolls itself to the current page, and drags the whole
// page down with it. When it finds a position from before, it only scrolls itself. So give it one.
config.plugins.transformers.push({
  name: "PageStaysAtTheTop",
  externalResources: () => ({
    js: [
      {
        loadTime: "beforeDOMReady",
        contentType: "inline",
        script: `sessionStorage.getItem("explorerScrollTop") ?? sessionStorage.setItem("explorerScrollTop", "0")`,
      },
    ],
  }),
})

// SHOW_DRAFTS=1 npx quartz build --serve: a preview with the drafts in it. The real site never has them.
if (process.env.SHOW_DRAFTS) {
  config.plugins.filters = config.plugins.filters.filter((filter) => filter.name !== "RemoveDrafts")
}

export default config
export const layout = await loadQuartzLayout()
