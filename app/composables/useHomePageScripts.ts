import { loadDeferredScript } from '~/utils/load-deferred-script'

type WindowWithNm = Window & {
  __nmHomeEffectsPromise?: Promise<void>
}

/** Lenis, smooth scroll, products/process scroll-sync (verstka assets). */
export function useHomePageScripts(): void {
  onMounted(() => {
    const win = window as WindowWithNm

    if (!win.__nmHomeEffectsPromise) {
      win.__nmHomeEffectsPromise = (async () => {
        await loadDeferredScript('https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js')
        await loadDeferredScript('/assets/js/smooth-scroll.js')
        await loadDeferredScript('/assets/js/process.js')
        await loadDeferredScript('/assets/js/products-scroll.js')
        await loadDeferredScript('/assets/js/text-walker.js')
      })()
    }

    win.__nmHomeEffectsPromise?.then(() => {
      window.dispatchEvent(new Event('resize'))
      window.dispatchEvent(new Event('load'))
    })
  })
}