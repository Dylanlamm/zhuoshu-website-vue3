import { onMounted, onUnmounted } from 'vue'

/**
 * Hero 区域鼠标跟随 glow + 背景视差
 */
export function useMouseGlow() {
  let heroSection = null
  let bgGlow = null
  let bgGrid = null
  let mouseRafId = null
  let scrollTicking = false
  let mouseHandler = null
  let scrollHandler = null

  onMounted(() => {
    bgGlow = document.querySelector('.bg-glow')
    bgGrid = document.querySelector('.bg-grid')
    heroSection = document.querySelector('section:first-of-type')

    // Hero mouse-follow glow
    if (heroSection && bgGlow) {
      mouseHandler = (e) => {
        if (mouseRafId) return
        mouseRafId = requestAnimationFrame(() => {
          const x = (e.clientX / window.innerWidth) * 100
          const y = (e.clientY / window.innerHeight) * 100
          bgGlow.style.background = `radial-gradient(ellipse at ${x}% ${y}%, rgba(91, 91, 214, 0.08) 0%, transparent 60%)`
          mouseRafId = null
        })
      }
      heroSection.addEventListener('mousemove', mouseHandler)
    }

    // Background parallax
    if (bgGrid || bgGlow) {
      scrollHandler = () => {
        if (!scrollTicking) {
          requestAnimationFrame(() => {
            const scrolled = window.scrollY
            if (bgGlow) bgGlow.style.transform = `translateX(-50%) translateY(${scrolled * 0.15}px)`
            if (bgGrid) bgGrid.style.transform = `translateY(${scrolled * 0.08}px)`
            scrollTicking = false
          })
          scrollTicking = true
        }
      }
      window.addEventListener('scroll', scrollHandler, { passive: true })
    }
  })

  onUnmounted(() => {
    if (mouseHandler && heroSection) {
      heroSection.removeEventListener('mousemove', mouseHandler)
    }
    if (scrollHandler) {
      window.removeEventListener('scroll', scrollHandler)
    }
  })
}
