(() => {
  const root = document.documentElement
  root.classList.add('js-enabled')
  try {
    const saved = localStorage.getItem('alif-theme')
    if (saved === 'dark' || (!saved && matchMedia('(prefers-color-scheme: dark)').matches)) root.dataset.theme = 'dark'
  } catch {}
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme')
    function describe() {
      const label = root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      button.title = label
      button.setAttribute('aria-label', label)
    }
    describe()
    button.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
      try { localStorage.setItem('alif-theme',root.dataset.theme) } catch {}
      describe()
    })
  })
})()
