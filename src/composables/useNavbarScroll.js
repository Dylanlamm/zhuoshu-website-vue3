import { onMounted, onUnmounted } from 'vue'

/**
 * 导航栏滚动模糊 composable
 */
export function useNavbarScroll() {
  let navbar = null
  let scrollHandler = null

  onMounted(() => {
    navbar = document.querySelector('.navbar')
    if (!navbar) return

    scrollHandler = () => {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled')
      } else {
        navbar.classList.remove('scrolled')
      }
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
