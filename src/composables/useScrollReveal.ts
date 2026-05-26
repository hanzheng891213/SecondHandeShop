/**
 * [front-skill: scroll-driven-reveal.md]
 * IntersectionObserver fallback for CSS animation-timeline: view()
 * 微信小程序不支持 view() 时间线，统一使用此回退方案
 */
import { onMounted, onUnmounted, type Ref } from 'vue'

export function useScrollReveal(containerRef?: Ref<HTMLElement | null>) {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    // #ifdef H5
    observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
            observer?.unobserve(el)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    )

    const selector = containerRef?.value
      ? containerRef.value.querySelectorAll('[data-reveal]')
      : document.querySelectorAll('[data-reveal]')

    selector.forEach(el => {
      const htmlEl = el as HTMLElement
      htmlEl.style.opacity = '0'
      htmlEl.style.transform = 'translateY(40rpx)'
      htmlEl.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
      observer?.observe(htmlEl)
    })
    // #endif
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return { observer }
}
