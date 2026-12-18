# Lawvare — Vue 3 landing page node v24.21.0

Адаптивна верстка на основі наданого макета Home Page. Vue 3 Composition API, Vite, Vue Router, Sass, Swiper, GSAP. Зображення експортовано з наданого PDF; UI не є єдиним фоновим скриншотом.

## Запуск
```bash
npm install
npm run dev
```

Команда npm run dev автоматично відкриває браузер. Production: npm run build; npm run preview.

Кожна секція має власну папку в src/components/HomeView: Vue-компонент, SCSS і локальний data.js за потреби. Загальні змінні та базові стилі — у src/assets/scss, спільні дані та функція завантаження зображень — у src/data. Зображення WebP локальні. Форма демонстраційна, не має backend. Дані відгуків, статистики та блогу є макетним контентом, не перевіреними твердженнями; перед публікацією замініть їх реальними даними. Мобільне компонування адаптовано самостійно, оскільки надано лише один макет. У макеті є одна сторінка, тому реалізовано HomeView і службовий NotFoundView, без вигаданих сторінок About, Case або Contact. Навігація до їхніх розділів працює через Vue Router і hash-якорі.

Додано Header, контент TopBlock та Protecting Rights відповідно до другого макета. Оригінальні медіафайли нової секції не надано окремо: використано наявні фотографії з першого PDF, а кнопка прев’ю відкриває фото замість відео. Відсотки у секції є демонстраційними.

Кожна з дев’яти секцій HomeView має власні локальні Vue, SCSS і data.js. App.vue містить спільні Header, Footer, RouterView та діалог; HomeView збирає секції і передає події діалогу. Компоненти, які використовуються спільно, знаходяться в корені components/. Папку public/ збережено в корені; наразі вона не містить окремих користувацьких статичних ресурсів. Файли з public/ під час збірки не перейменовуються і не конвертуються.

## Маршрутизація і базовий шлях

Стандартний base для локального запуску або кореня домену — '/'. Для GitHub Pages project site створіть файл .env.production (або задайте змінну оточення) з фактичною назвою репозиторію:

```dotenv
VITE_BASE_PATH=/your-repository/
```

Перевірте шлях перед npm run deploy. Назву репозиторію не зашито в код. Для history-mode у звичайного вебсервера має бути fallback до index.html; під час Vite build плагін pages-fallback створює dist/404.html з фінального index.html для GitHub Pages. Він завантажує застосунок на невідомих шляхах, але GitHub Pages може повернути HTTP 404 при прямому відкритті такого URL. Якщо використовується інший сервер із rewrite / SPA fallback, цей компроміс відсутній. NotFoundView має посилання на головну і мета robots noindex, follow.

## Анімації
GSAP + ScrollTrigger: директиви `v-gsap`, `v-count`, `v-progress` у src/directives/animations.js. Анімації запускаються один раз при вході елемента у viewport. Vue автоматично очищає директиви при демонтуванні. Додаткові CSS-анімації — src/assets/scss/_animations.scss. Враховано prefers-reduced-motion; за зменшеного руху відображаються фінальні значення без анімацій. Swiper зберігає власну логіку переходів.

# GSAP — директиви Vue 3

Документація для `src/directives/gsap.js`. Доступні `v-gsap` та `v-progress`.

## 1. Встановлення та реєстрація

```bash
npm install gsap
```

У `main.js` перед `app.mount()`:

```js
import { gsapAnimation, progress } from '@/directives/gsap.js';

app.directive('gsap', gsapAnimation);
app.directive('progress', progress);
```

## 2. Параметри v-gsap

| Параметр | Тип | За замовчуванням | Опис |
|---|---|---|---|
| `selector` | string / null | null | Селектор дочірніх елементів |
| `x` | number | 0 | Початкове зміщення по X, px |
| `y` | number | 40 | Початкове зміщення по Y, px |
| `scale` | number | 1 | Початковий масштаб |
| `opacity` | number | 0 | Початкова прозорість |
| `rotation` | number | 0 | Початковий кут, градуси |
| `duration` | number | 0.7 | Тривалість, с |
| `delay` | number | 0 | Затримка, с |
| `stagger` | number | 0.09 | Інтервал між початками анімацій, с |
| `ease` | string | power2.out | Функція плавності |
| `start` | string | top 85% | Позиція запуску ScrollTrigger |
| `once` | boolean | true | Одноразовий запуск |
| `immediate` | boolean | false | Запуск без ScrollTrigger |
| `toggleActions` | string | play none none reverse | Дії при перетині меж тригера; застосовується при once: false |
| `count` | boolean / string / number | false | Режим числового лічильника |
| `from` | number | 0 | Початкове число лічильника |

## 3. Базові анімації

```vue
<!-- Знизу -->
<div v-gsap>Content</div>
<!-- Зверху -->
<div v-gsap="{ y: -40 }">Content</div>
<!-- Зліва -->
<div v-gsap="{ x: -60, y: 0 }">Content</div>
<!-- Справа -->
<div v-gsap="{ x: 60, y: 0 }">Content</div>
<!-- Лише прозорість -->
<div v-gsap="{ y: 0 }">Content</div>
<!-- Збільшення -->
<div v-gsap="{ scale: 0.8, y: 0 }">Content</div>
<!-- Зменшення -->
<div v-gsap="{ scale: 1.2, y: 0 }">Content</div>
<!-- Обертання -->
<div v-gsap="{ rotation: -15, y: 0 }">Content</div>
<!-- Без зміни прозорості (для елемента з opacity: 1) -->
<div v-gsap="{ opacity: 1, y: 40 }">Content</div>
```

## 4. Комбінації параметрів

```vue
<!-- Діагональна поява -->
<div v-gsap="{ x: -50, y: 50, duration: 0.9 }">Content</div>
<!-- Зміщення + масштаб -->
<div v-gsap="{ y: 60, scale: 0.85, duration: 1 }">Content</div>
<!-- Масштаб + обертання -->
<div v-gsap="{ scale: 0.7, rotation: -12, y: 0 }">Content</div>
<!-- Пружна поява -->
<div v-gsap="{ scale: 0.8, y: 0, ease: 'back.out(1.7)' }">Content</div>
<!-- Повільна поява -->
<div v-gsap="{ y: 30, duration: 1.5, ease: 'power3.out' }">Content</div>
<!-- Запуск після монтування -->
<h1 v-gsap="{ immediate: true, delay: 0.2 }">Title</h1>
```

## 5. Послідовні анімації

### Окремі елементи

```vue
<h2 v-gsap>Title</h2>
<p v-gsap="{ delay: 0.15 }">Description</p>
<a v-gsap="{ delay: 0.3 }" href="#contact">Contact</a>
```

### Група через selector

```vue
<div class="items" v-gsap="{ selector: '.item', stagger: 0.15, y: 50 }">
    <article v-for="item in items" :key="item.id" class="item">
        {{ item.title }}
    </article>
</div>
```

### Через індекс v-for

```vue
<article v-for="(item, index) in items" :key="item.id"
         v-gsap="{ delay: index * 0.12 }">
    {{ item.title }}
</article>
```

### Почергова поява зліва та справа

```vue
<article v-for="(item, index) in items" :key="item.id"
         v-gsap="{ x: index % 2 === 0 ? -40 : 40, y: 0 }">
    {{ item.title }}
</article>
```

`selector` запускає групу від одного тригера; окремі директиви мають власні тригери. Не дублюйте обидва способи для тих самих елементів.

## 6. Керування прокручуванням

```vue
<div v-gsap="{ start: 'top 95%' }">Ранній запуск</div>
<div v-gsap="{ start: 'top 60%' }">Пізніший запуск</div>
<div v-gsap="{ once: false }">Поява та зворотна анімація</div>
<div v-gsap="{ once: false, toggleActions: 'restart none none reset' }">
    Повторний запуск після повернення
</div>
```

`toggleActions` задає чотири дії: onEnter, onLeave, onEnterBack, onLeaveBack. `immediate: true` вимикає ScrollTrigger, але не скасовує delay.

## 7. Числові лічильники

```vue
<span v-gsap="{ count: true }">70+</span>
<span v-gsap="{ count: true, duration: 1.5 }">95%</span>
<span v-gsap="{ count: true }">4.9</span>
<span v-gsap="{ count: true }">4,9</span>
<span v-gsap="{ count: true }">13 років</span>
<span v-gsap="{ count: '150+', from: 50, duration: 2 }">150+</span>
<span v-gsap="{ count: true, immediate: true }">100</span>
```

Режим count замінює звичайну анімацію, а не додає її. Для поєднання використовуйте вкладені елементи:

```vue
<div v-gsap="{ y: 30 }">
    <span v-gsap="{ count: true, duration: 1.5 }">70+</span>
    <p>Completed projects</p>
</div>
```

Число має бути на початку рядка. Підтримуються десяткові дроби, від’ємні числа та суфікси. Розділювачі тисяч не підтримуються. Використовуйте лише статичний текст без вкладеної розмітки; реактивні зміни не обробляються.

## 8. v-progress

```vue
<div class="progress">
    <span v-progress style="width: 85%"></span>
</div>
<div class="progress">
    <span v-progress="{ duration: 1.5, delay: 0.2 }" :style="{ width: '90%' }"></span>
</div>
```

```scss
.progress {
    height: 8px;
    background: #e5e5e5;
    border-radius: 4px;
    overflow: hidden;

    span {
        display: block;
        height: 100%;
        background: #b69d74;
        border-radius: inherit;
    }
}
```

| Параметр | За замовчуванням |
|---|---|
| duration | 1.1 |
| delay | 0 |
| ease | power3.out |
| start | top 94% |
| once | true |
| immediate | false |

Ширина визначає кінцеве заповнення; GSAP анімує scaleX від 0 до початкового масштабу.

## 9. Рекомендації та обмеження

- Для звичайних анімацій достатньо 0.5–0.9 с; для лічильників — 1–2 с.
- Не анімуйте один transform одночасно різними директивами або CSS transitions.
- Для горизонтальних зміщень перевіряйте відсутність горизонтального скролу.
- Не приховуйте контент глобально через opacity: 0: він має залишатися доступним без анімації.
- Спільний setup має приймати restore для відновлення тексту лічильника.
- Якщо count отримує значення через параметр, початковий текст елемента має відповідати цьому значенню, зокрема для режиму reduced motion.
- Параметри scrub, pin, repeat, markers та довільні GSAP-властивості не передбачені поточною реалізацією директиви.
- Приклади відповідають останній версії коду з обговорення; у реальному проєкті не тестувалися.

## 10. Документація

- [GSAP](https://gsap.com/docs/v3/)
- [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Vue custom directives](https://vuejs.org/guide/reusability/custom-directives.html)


## Організація SCSS без БЕМ
Прості назви класів у межах секцій: .grid, .content, .list, .item, .navigation. Вкладеність SCSS обмежує ці селектори відповідною секцією. Для станів використовуються окремі класи .featured, .outline, .is-open. Класи сторонньої бібліотеки Swiper не перейменовано.

## Відступи секцій
Клас .section у _global.scss задає однакові вертикальні відступи: 80px, до 1024px — 60px, до 560px — 40px, до 460px — 32px. Міксин m($width) доступний у mixins/_media-queries.scss. Секція Why використовує спільний верхній відступ, нижній — 0 для статуї. TopBlock, Cases та Footer зберігають власні відступи відповідно до макета.

## Притиснутий донизу футер
Flexbox-структура body → #app → .page → .main-content. Мінімальна висота body: 100vh (fallback), 100dvh. Футер залишається внизу екрана за короткого контенту та йде після контенту за довгої сторінки, без position: fixed.

## Структура медіаресурсів
`src/assets/image/index-page` містить папки секцій відповідно до наданої структури. Спільні SVG-іконки — у `image/icon`; іконки, що належать лише Why We або Expertise, — у відповідних папках. Спільні фотографії використовуються за шляхом до оригіналу, без дублювання. `getImage(path)` приймає шлях із розширенням відносно `assets/image`. `@img` вказує на `src/assets/image`.
Папки `fonts`, `protecting-rights` і `segmented-picker` зарезервовані: окремі фото та шрифти не надано, а segmented picker ще не реалізовано. Оригінальний logo.svg не надано; текстовий логотип залишено без змін.

## SCSS архітектура
main.scss підключає reset → default → typography → components → global → animations. Reset скидає браузерні стилі; default задає базові стилі, форми і sticky footer; typography містить шкалу h1–h6; global — універсальні класи та рейтинг. У кольорових секціях використовуються bg-cream і dark. SVG-маска rating.svg створена з п’яти зірок. Шрифти не надано, тому $f5 = $f (Arial). Для доступності збережено focus-visible, стандартні елементи вибору та зміну висоти textarea.

## Стилі компонентів
src/assets/scss/components містить тільки багаторазові UI-стилі: _button.scss, _slider.scss, _app-icon.scss і _dialog.scss. Вони підключаються через _index.scss. Унікальні стилі секцій залишаються поряд з відповідними Vue-файлами та підключаються через style src. Мобільна кнопка меню знаходиться у стилях Header; рейтинг — у _global.scss за попереднім запитом.

Головний блок — TopBlock: components/HomeView/top-block, клас .top-block, імпортовані дані topBlock, selector анімацій і папка зображення index-page/top-block. Якір #home збережено.

## Production-оптимізація зображень і GitHub Pages

- `npm run build` — Vite + Sharp: перевіряє растрові файли, що фактично потрапляють у збірку; JPG/PNG конвертує, якщо економія не менше 5% і 1024 байт; нові URL перезаписує у JS, CSS, HTML (включно із srcset).
- `helpers/image-optimizer.mjs`: параметри quality, alphaQuality, effort, losslessPng, minSavingsPercent, minSavingsBytes, concurrency у vite.config.js.
- PNG обробляється без втрат, JPEG — з quality 82; підібраний поріг не гарантує піксельної ідентичності lossy-формату.
- Джерела у src не змінюються. Існуючі WebP/AVIF та інші непідтримувані формати пропускаються. Окремо скопійовані файли public із фіксованими URL не перейменовуються; для оптимізації перенесіть їх до Vite-managed assets. Зовнішні source maps відключають post-build конвертацію, щоб не пошкодити мапи.
- Кеш — у Vite cacheDir/image-optimizer. Якщо кеш недоступний, build продовжується.
- `npm run test:images` — інтеграційний тест на синтетичних JPG/PNG, прозорості, посиланнях HTML/CSS/JS/srcset, пропуску малого файла, некоректному зображенні й повторній автоматичній збірці з кешем.
- `npm run preview` — перегляд dist.
- `npm run deploy` — `npm run build && gh-pages -d dist`. Виконуйте тільки у власному Git-репозиторії з налаштованим remote та правом публікації. У GitHub Pages оберіть джерело Deploy from a branch → gh-pages → / (root). Для GitHub Pages project site перед запуском deploy створіть .env.production (приклад нижче) з фактичним шляхом репозиторію. Деплой не запускався.
- Оригінальний макет має 11 растрових активів, усі вже WebP; під час реальної збірки вони коректно пропущені без повторного стискання. Конвертація перевірена окремим тестом.

Для локального запуску використовуйте Node.js 22 LTS або сумісну версію (Sharp вимагає >=20.9.0).
