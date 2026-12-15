import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const instances = new WeakMap()
const motionQuery = '(prefers-reduced-motion: no-preference)'

function setup(el, create, restore = () => {}) {
  const media = gsap.matchMedia()
  let tween
  const finish = () => tween?.progress(1)
  el.addEventListener('focusin', finish)
  media.add(motionQuery, () => {
    tween = create()
    return () => { tween = undefined; restore() }
  })
  instances.set(el, () => {
    el.removeEventListener('focusin', finish)
    media.revert()
  })
}

function cleanup(el) {
  instances.get(el)?.()
  instances.delete(el)
}

export const reveal = {
  mounted(el, { value }) {
    const { selector, y = 24, delay = 0, stagger = 0.09, immediate = false } = value || {}
    const targets = selector ? [...el.querySelectorAll(selector)] : [el]
    if (!targets.length) return

    setup(el, () => gsap.from(targets, {
      opacity: 0,
      y,
      duration: 0.7,
      ease: 'power2.out',
      delay,
      stagger,
      clearProps: 'opacity,transform',
      ...(immediate ? {} : {
        scrollTrigger: { trigger: el, start: 'top 94%', once: true }
      })
    }))
  },
  unmounted: cleanup
}

export const count = {
  mounted(el, { value }) {
    const label = String(value)
    const match = label.match(/^(\d+)(.*)$/)
    if (!match) return
    const [, number, suffix] = match
    setup(el, () => {
      const counter = { value: 0 }
      el.textContent = '0' + suffix
      return gsap.to(counter, {
        value: Number(number),
        duration: 1.25,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 94%', once: true },
        onUpdate: () => { el.textContent = Math.round(counter.value) + suffix },
        onComplete: () => { el.textContent = label },
        onInterrupt: () => { el.textContent = label }
      })
    }, () => { el.textContent = label })
    // Restore original text if the motion preference changes or the directive is removed.
    const dispose = instances.get(el)
    instances.set(el, () => { dispose?.(); el.textContent = label })
  },
  unmounted: cleanup
}

export const progress = {
  mounted(el) {
    setup(el, () => gsap.from(el, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 1.1,
      ease: 'power3.out',
      clearProps: 'transform,transformOrigin',
      scrollTrigger: { trigger: el.parentElement, start: 'top 94%', once: true }
    }))
  },
  unmounted: cleanup
}
