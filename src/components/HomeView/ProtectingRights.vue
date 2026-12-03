<script setup>
import protectingRights1 from "@img/index-page/protecting-rights/protecting-rights-1.jpg";
import protectingRights2 from "@img/index-page/protecting-rights/protecting-rights-2.jpg";
import protectingRights3 from "@img/index-page/protecting-rights/protecting-rights-3.jpg";
import CircleText from "@/components/CircleText.vue";
</script>

<template>
  <section class="protecting-rights section bg-cream">
    <div class="center">
      <div class="items">
        <div class="item">
          <h2>Protecting Rights with Integrity and Expertise</h2>

          <p>
            Lawvare delivers trusted legal solutions with integrity and excellence. We empower clients by safeguarding
            their rights and providing expert guidance.
          </p>

          <a class="btn" href="#about">Learn More</a>

          <div class="information-card mt-52">
            <div class="card">
              <img :src="protectingRights1" alt="">

              <div>
                <h4>Commercial Litigation</h4>

                <h6>
                  Ultrices massa felis dolor imperdiet penatibus magna volutpat dis etiam condimentum feugiat habitant
                  nunc
                </h6>
              </div>
            </div>

            <div class="card">
              <img :src="protectingRights2" alt="">

              <div>
                <h4>Strategic Information</h4>

                <h6>
                  Eros a ex at penatibus cras odio ullamcorper penatibus bibendum aptent lectus lobortis bibendum per
                </h6>
              </div>
            </div>
          </div>
        </div>

        <div class="item">
          <a href="#modal" class="modal-video">
            <img :src="protectingRights3" alt="">

            <div class="play">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="29" viewBox="0 0 24 29" fill="none"><path d="M0 26.3666V2.43343C0 1.72258 0.241184 1.13919 0.723553 0.683243C1.20592 0.227746 1.76883 0 2.41229 0C2.61331 0 2.8241 0.029394 3.04465 0.0881823C3.2652 0.146522 3.47576 0.234479 3.67634 0.352055L22.3037 12.3442C22.6693 12.5964 22.9434 12.8984 23.1258 13.2503C23.3086 13.6025 23.4 13.9858 23.4 14.4C23.4 14.8142 23.3086 15.1975 23.1258 15.5497C22.9434 15.9016 22.6693 16.2036 22.3037 16.4558L3.67634 28.4479C3.47532 28.5655 3.26409 28.6535 3.04265 28.7118C2.82166 28.7706 2.61065 28.8 2.40963 28.8C1.76573 28.8 1.20326 28.5722 0.722223 28.1167C0.240741 27.6608 0 27.0774 0 26.3666Z" fill="#1B2518"/></svg>
              <CircleText text="Partners Lawvare Your Transtred Legal" :radius="60"/>
            </div>
          </a>

          <dl class="skills">
            <div
                v-for="[label, percent] in
                [['Corporate Law Specialist', 90],
                ['Case Management', 80],
                ['Research & Analysis Skill', 75]]"
                :key="label"
            >
              <dt>{{ label }}</dt>
              <dd>{{ percent }}%</dd>
              <dd
                  class="bar"
                  :style="{ '--progress': percent + '%' }">
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

</style>