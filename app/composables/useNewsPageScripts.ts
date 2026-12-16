import { loadDeferredScript } from '~/utils/load-deferred-script'

export function useNewsPageScripts(): void {
  onMounted(() => {
    void (async () => {
      await loadDeferredScript('https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js')
      await loadDeferredScript('/assets/js/smooth-scroll.js')
      await loadDeferredScript('/assets/js/text-walker.js')
    })()
  })
}

export function useNewsSingleScripts(): void {
  onMounted(() => {
    void (async () => {
      await loadDeferredScript('https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js')
      await loadDeferredScript('/assets/js/smooth-scroll.js')
      await loadDeferredScript('/assets/js/post-contents.js')
      await loadDeferredScript('/assets/js/text-walker.js')
    })()
  })
}