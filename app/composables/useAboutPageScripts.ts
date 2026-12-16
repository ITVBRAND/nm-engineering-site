import { loadDeferredScript } from '~/utils/load-deferred-script'

/** Smooth scroll + typography helpers on the about page (no products/process). */
export function useAboutPageScripts(): void {
  onMounted(() => {
    void (async () => {
      await loadDeferredScript('https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js')
      await loadDeferredScript('/assets/js/smooth-scroll.js')
      await loadDeferredScript('/assets/js/text-walker.js')
      window.dispatchEvent(new Event('resize'))
    })()
  })
}