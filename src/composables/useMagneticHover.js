import { onMounted, onUnmounted } from 'vue'

/**
 * 按钮磁吸 hover 效果
 * @param {string} selector - CSS 选择器，默认 .btn-primary
 */
export function useMagneticHover(selector = '.btn-primary') {
  let elements = []
  const handlers = []

  const attach = (el) => {
    const mousemove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      el.style.transform = `translateY(-1px) translate(${x * 0.08}px, ${y * 0.08}px)`
    }
    const mouseleave = () => {
      el.style.transform = ''
    }
    el.addEventListener('mousemove', mousemove)
    el.addEventListener('mouseleave', mouseleave)
    handlers.push({ el, mousemove, mouseleave })
  }

  onMounted(() => {
    elements = document.querySelectorAll(selector)
    elements.forEach(attach)
  })

  onUnmounted(() => {
    handlers.forEach(({ el, mousemove, mouseleave }) => {
      el.removeEventListener('mousemove', mousemove)
      el.removeEventListener('mouseleave', mouseleave)
    })
  })
}
