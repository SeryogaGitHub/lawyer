<script setup>
import protectingRights1 from '@img/index-page/protecting-rights/protecting-rights-1.jpg'
import protectingRights2 from '@img/index-page/protecting-rights/protecting-rights-2.jpg'
import protectingRights3 from '@img/index-page/protecting-rights/protecting-rights-3.jpg'

import { ref, onMounted, onBeforeUnmount } from 'vue'
import GLightbox from 'glightbox'
import 'glightbox/dist/css/glightbox.css'

import CircleText from '@/components/CircleText.vue'
import { protectingRights } from '@data/protectingRights'

const images = {
  protectingRights1,
  protectingRights2,
  protectingRights3,
}

let lightbox

onMounted(() => {
  lightbox = GLightbox({
    elements: [
      {
        href: 'https://www.youtube.com/watch?v=RoYmCpB9D-U',
        type: 'video',
        source: 'youtube'
      }
    ],
    autoplayVideos: true
  })
})

onBeforeUnmount(() => {
  lightbox?.destroy()
})

const openVideo = () => {
  lightbox?.open()
}
</script>

<template>
  <section class="protecting-rights section bg-cream">
    <div class="center">
      <div class="items">
        <div class="item">
          <h2>{{ protectingRights.title }}</h2>

          <p>{{ protectingRights.description }}</p>

          <a
              class="btn"
              :href="protectingRights.button.link"
          >
            {{ protectingRights.button.text }}
          </a>

          <div class="information-card mt-52">
            <div
                v-for="card in protectingRights.cards"
                :key="card.title"
                class="card"
            >
              <img
                  :src="images[card.image]"
                  alt=""
              >

              <div>
                <h4>{{ card.title }}</h4>
                <h6>{{ card.description }}</h6>
              </div>
            </div>
          </div>
        </div>

        <div class="item">
          <a
              :href="protectingRights.video.link"
              class="modal-video"
          >
            <img
                :src="images[protectingRights.video.image]"
                alt=""
            >

            <div class="play" @click="openVideo">
              <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="29"
                  viewBox="0 0 24 29"
                  fill="none"
              >
                <path
                    d="M0 26.3666V2.43343C0 1.72258 0.241184 1.13919 0.723553 0.683243C1.20592 0.227746 1.76883 0 2.41229 0C2.61331 0 2.8241 0.029394 3.04465 0.0881823C3.2652 0.146522 3.47576 0.234479 3.67634 0.352055L22.3037 12.3442C22.6693 12.5964 22.9434 12.8984 23.1258 13.2503C23.3086 13.6025 23.4 13.9858 23.4 14.4C23.4 14.8142 23.3086 15.1975 23.1258 15.5497C22.9434 15.9016 22.6693 16.2036 22.3037 16.4558L3.67634 28.4479C3.47532 28.5655 3.26409 28.6535 3.04265 28.7118C2.82166 28.7706 2.61065 28.8 2.40963 28.8C1.76573 28.8 1.20326 28.5722 0.722223 28.1167C0.240741 27.6608 0 27.0774 0 26.3666Z"
                    fill="#1B2518"
                />
              </svg>

              <CircleText
                  :text="protectingRights.video.circleText"
                  :radius="60"
              />
            </div>
          </a>

          <dl class="skills">
            <div
                v-for="skill in protectingRights.skills"
                :key="skill.label"
            >
              <dt>{{ skill.label }}</dt>

              <dd>{{ skill.percent }}%</dd>

              <dd
                  class="bar"
                  :style="{ '--progress': `${skill.percent}%` }"
              ></dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

</style>