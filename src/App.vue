<script setup>
import Footer from '@/components/Footer/Footer.vue'
import Popup from '@/components/Popup/Popup.vue'
import {ref} from "vue";

const popup = ref(null);

function open(item = null) {
  popup.value?.open(item);
}
</script>

<template>
  <div class="page">
    <main class="main-content" id="main-content">
      <RouterView v-slot="{ Component }">
        <component
          :is="Component"
          @contact="open()"
          @details="open"
        />
      </RouterView>
    </main>

    <Footer @contact="open()" />
  </div>

  <Popup ref="popup" />
</template>