import { onMounted, onUnmounted, nextTick } from 'vue'

/**
 * 滚动揭示动画 composable
 * 使用 IntersectionObserver 在元素进入视口时添加 .visible 类
 */
export function useScrollReveal() {
  let observer = null
  let counterObserver = null

  const runCounter = (el) => {
    const target = parseInt(el.dataset.count, 10)
    if (Number.isNaN(target)) return
    const duration = 1600
    const start = performance.now()
    const statNum = el.closest('.stat-num')
    if (statNum) statNum.classList.add('counting')

    const animate = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      el.textContent = Math.floor(target * eased)
      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        el.textContent = target
        if (statNum) {
          setTimeout(() => statNum.classList.remove('counting'), 600)
        }
      }
    }
    requestAnimationFrame(animate)
  }

  const setupObservers = () => {
    // Reveal observer
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    })

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))

    // Auto-stagger grid children
    document.querySelectorAll('.grid, .bento').forEach(grid => {
      const children = grid.querySelectorAll(':scope > .reveal')
      children.forEach((child, i) => {
        const hasDelayClass = [...child.classList].some(c => /^reveal-d[1-5]$/.test(c))
        if (!hasDelayClass) {
          child.style.transitionDelay = (i * 0.06) + 's'
        }
      })
    })

    // Stats items stagger entrance
    const statsRow = document.querySelector('.stats-row')
    if (statsRow) {
      statsRow.querySelectorAll('.stat-item').forEach((item, i) => {
        item.style.opacity = '0'
        item.style.transform = 'translateY(16px)'
        item.style.transition = `opacity 0.6s var(--ease-out) ${i * 0.1}s, transform 0.6s var(--ease-out) ${i * 0.1}s`
      })
      const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.stat-item').forEach(item => {
              item.style.opacity = '1'
              item.style.transform = 'translateY(0)'
            })
            statsObserver.unobserve(entry.target)
          }
        })
      }, { threshold: 0.15 })
      statsObserver.observe(statsRow)
    }

    // Counter observer
    counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runCounter(entry.target)
          counterObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.15 })

    document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el))

    // Fallback: trigger counters already in viewport
    setTimeout(() => {
      document.querySelectorAll('[data-count]').forEach(el => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0 && el.textContent === '0') {
          runCounter(el)
          counterObserver.unobserve(el)
        }
      })
    }, 300)
  }

  onMounted(() => {
    nextTick(() => {
      setupObservers()
    })
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
    if (counterObserver) counterObserver.disconnect()
  })
}
