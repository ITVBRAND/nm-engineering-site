type WindowWithScripts = Window & {
  __nmDeferredScripts?: Set<string>
}

export function loadDeferredScript(src: string): Promise<void> {
  const win = window as WindowWithScripts
  win.__nmDeferredScripts ??= new Set()

  if (win.__nmDeferredScripts.has(src) || document.querySelector(`script[src="${src}"]`)) {
    win.__nmDeferredScripts.add(src)
    return Promise.resolve()
  }

  return new Promise((resolve, reject) => {
    const el = document.createElement('script')
    el.src = src
    el.defer = true
    el.onload = () => {
      win.__nmDeferredScripts?.add(src)
      resolve()
    }
    el.onerror = () => reject(new Error(`Failed to load script: ${src}`))
    document.body.appendChild(el)
  })
}