<script setup>
import { ref, nextTick } from 'vue';
import { popup } from './data.js';

const dialog = ref(null);
const content = ref(null);
const submitted = ref(false);
const isClosing = ref(false);

async function open(item = null) {
  content.value = item;
  submitted.value = false;
  isClosing.value = false;

  await nextTick();

  if (dialog.value && !dialog.value.open) {
    dialog.value.showModal();
  }
}

function close() {
  if (!dialog.value?.open || isClosing.value) return;

  dialog.value.querySelectorAll('video').forEach(video => {
    video.pause();
  });

  isClosing.value = true;
}

function onAnimationEnd(event) {
  if (
    event.target !== dialog.value ||
    event.animationName !== 'popup-close' ||
    !isClosing.value
  ) return;

  dialog.value.close();

  content.value = null;
  isClosing.value = false;
}

function submit() {
  submitted.value = true;
}

defineExpose({
  open,
  close
});
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      class="popup"
      :class="{ closing: isClosing }"
      aria-labelledby="popup-title"
      @click.self="close"
      @cancel.prevent="close"
      @animationend="onAnimationEnd"
    >
      <template v-if="content">
        <h3 id="popup-title">
          {{ content.title }}
        </h3>

        <iframe
          v-if="content.media?.type === 'youtube'"
          :src="content.media.src"
          :title="content.title"
          class="video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>

        <img
          v-else-if="content.media?.type === 'image' || content.previewImage"
          :src="content.media?.type === 'image'
    ? content.media.src
    : content.previewImage"
          :alt="content.alt || popup.labels.previewAlt"
          class="photo"
        >

        <p>{{ content.description }}</p>
      </template>

      <template v-else>
        <h3 id="popup-title">
          {{ popup.title }}
        </h3>

        <form
          v-if="!submitted"
          @submit.prevent="submit"
        >
          <label
            v-for="(field, key) in popup.form.fields"
            :key="key"
          >
            {{ field.label }}

            <textarea
              v-if="field.type === 'textarea'"
              :name="key"
              :required="field.required"
              :rows="field.rows"
            ></textarea>

            <input
              v-else
              :name="key"
              :type="field.type"
              :required="field.required"
              :autocomplete="field.autocomplete"
            >
          </label>

          <button class="btn" type="submit">
            {{ popup.form.button.title }}
          </button>

          <small>{{ popup.form.description }}</small>
        </form>

        <p v-else role="status">
          {{ popup.form.success }}
        </p>
      </template>

      <button
        class="btn-menu open"
        type="button"
        :aria-label="popup.labels.close"
        @click="close"
      >
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </button>
    </dialog>
  </Teleport>
</template>

<style lang="scss" src="./popup.scss"></style>