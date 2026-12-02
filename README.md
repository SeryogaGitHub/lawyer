# Vue 3 + Vite + Node v24.21.0

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).

## CircleText

Компонент `CircleText` розміщує текст по колу. Кожен символ повертається навколо центра, формуючи круговий напис.

### Стилізація

- `--radius` задає радіус кола. Більше значення збільшує діаметр і відстань символів від центра.
- `.circle-text` задає розмір контейнера.
- `.char` задає позицію та обертання окремого символу.
- Пробіли у фразі зберігаються як нерозривні пробіли.

```scss
.circle-text {
  position: relative;
  width: calc(var(--radius) * 2);
  height: calc(var(--radius) * 2);
  border-radius: 50%;

  .char {
    position: absolute;
    top: 50%;
    left: 50%;
    height: var(--radius);
    transform-origin: 50% 100%;
    transform:
      translate(-50%, -100%)
      rotate(calc(var(--i) * 1turn / var(--count)));
  }
}

<CircleText text="Partners Lawvare Your Transtred Legal" :radius="140" />