import { onMounted, onUnmounted } from 'vue'

/**
 * 滚动进度条 composable
 */
export function useScrollProgress() {
  let progressBar = null
  let scrollHandler = null

  onMounted(() => {
    progressBar = document.querySelector('.scroll-progress')
    if (!progressBar) {
      progressBar = document.createElement('div')
      progressBar.className = 'scroll-progress'
      document.body.appendChild(progressBar)
    }

    scrollHandler = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (window.scrollY / scrollHeight) * 100
      progressBar.style.width = Math.min(progress, 100) + '%'
    }

    window.addEventListener('scroll', scrollHandler, { passive: true })
    scrollHandler()
  })

  onUnmounted(() => {
    if (scrollHandler) {
      window.removeEventListener('scroll', scrollHandler)
    }
  })
}
