import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
// @ts-ignore
import pickerScript from "./quartz/components/scripts/picker.inline"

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

// The journey on the ML Algorithm Picker page. On all the other pages it does nothing.
config.plugins.transformers.push({
  name: "AlgorithmPicker",
  externalResources: () => ({
    js: [{ loadTime: "afterDOMReady", contentType: "inline", script: pickerScript }],
  }),
})

// SHOW_DRAFTS=1 npx quartz build --serve: a preview with the drafts in it. The real site never has them.
if (process.env.SHOW_DRAFTS) {
  config.plugins.filters = config.plugins.filters.filter((filter) => filter.name !== "RemoveDrafts")
}

export default config
export const layout = await loadQuartzLayout()
