import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const instances = new WeakMap();
const motionQuery = '(prefers-reduced-motion: no-preference)';

function setup(el, create) {
  const media = gsap.matchMedia();

  let tween;

  const finish = () => tween?.progress(1);

  el.addEventListener('focusin', finish);

  media.add(motionQuery, () => {
    tween = create();

    return () => {
      tween = undefined;
    };
  });

  instances.set(el, () => {
    el.removeEventListener('focusin', finish);
    media.revert();
  });
}

function cleanup(el) {
  instances.get(el)?.();
  instances.delete(el);
}

export const gsapAnimation = {
  mounted(el, { value }) {
    const options = {
      selector: null,
      x: 0,
      y: 40,
      scale: 1,
      opacity: 0,
      rotation: 0,
      duration: 0.7,
      delay: 0,
      stagger: 0.09,
      ease: 'power2.out',
      start: 'top 85%',
      once: true,
      immediate: false,
      toggleActions: 'play none none reverse',
      ...value
    };

    const targets = options.selector
        ? [...el.querySelectorAll(options.selector)]
        : [el];

    if (!targets.length) return;

    setup(el, () => gsap.from(targets, {
      opacity: options.opacity,
      x: options.x,
      y: options.y,
      scale: options.scale,
      rotation: options.rotation,
      duration: options.duration,
      delay: options.delay,
      stagger: options.stagger,
      ease: options.ease,

      ...(options.immediate ? {} : {
        scrollTrigger: {
          trigger: el,
          start: options.start,
          once: options.once,
          toggleActions: options.once
              ? 'play none none none'
              : options.toggleActions
        }
      })
    }));
  },

  beforeUnmount: cleanup
};

export const progress = {
  mounted(el, { value }) {
    const options = {
      duration: 1.1,
      delay: 0,
      ease: 'power3.out',
      start: 'top 94%',
      once: true,
      immediate: false,
      ...value
    };

    setup(el, () => gsap.from(el, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: options.duration,
      delay: options.delay,
      ease: options.ease,

      ...(options.immediate ? {} : {
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: options.start,
          once: options.once,
          toggleActions: options.once
              ? 'play none none none'
              : 'play none none reverse'
        }
      })
    }));
  },

  beforeUnmount: cleanup
};

export const count = {
  mounted(el, { value }) {
    const options = {
      value: el.textContent.trim(),
      from: 0,
      duration: 1.25,
      delay: 0,
      ease: 'power2.out',
      start: 'top 94%',
      immediate: false,
      ...(typeof value === 'object' && value !== null
          ? value
          : value != null
              ? { value }
              : {})
    };

    const label = String(options.value);
    const match = label.match(/^(-?\d+(?:[.,]\d+)?)(.*)$/);

    if (!match) return;

    const [, number, suffix] = match;
    const target = Number(number.replace(',', '.'));
    const decimals = number.split(/[.,]/)[1]?.length || 0;
    const separator = number.includes(',') ? ',' : '.';

    const format = (number) => {
      return number
          .toFixed(decimals)
          .replace('.', separator) + suffix;
    };

    setup(el, () => {
      const counter = { value: options.from };

      el.textContent = format(counter.value);

      return gsap.to(counter, {
        value: target,
        duration: options.duration,
        delay: options.delay,
        ease: options.ease,

        ...(options.immediate ? {} : {
          scrollTrigger: {
            trigger: el,
            start: options.start,
            once: true
          }
        }),

        onUpdate: () => {
          el.textContent = format(counter.value);
        },

        onComplete: () => {
          el.textContent = label;
        }
      });
    }, () => {
      el.textContent = label;
    });
  },

  beforeUnmount: cleanup
};