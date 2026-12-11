<script>
import AppIcon from "../AppIcon.vue";
export default {
  components: { AppIcon },
  props: { note: Object, count: Number },
  emits: ["select"],
};
</script>

<template>
  <button class="note-card" @click="$emit('select', note.id)">
    <img
      v-if="['vanille', 'rose', 'bergamote', 'santal'].includes(note.id)"
      :src="'/images/notes/' + note.id + '.jpg'"
      :alt="$noteLabel(note)"
      loading="lazy"
    />
    <span
      v-else
      class="note-symbol"
      :class="'note-' + note.family.toLowerCase()"
      ><AppIcon name="leaf"
    /></span>
    <span class="note-family">{{ $t(note.family) }}</span>
    <h3>{{ $noteLabel(note) }}</h3>
    <p>{{ $noteDescription(note) }}</p>
    <span class="text-button"
      >{{ $t("Explorer") }} {{ count }}
      {{ $t(count === 1 ? "parfum" : "parfums") }}</span
    >
  </button>
</template>
