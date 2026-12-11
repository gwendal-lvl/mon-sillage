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
      :alt="note.name"
      loading="lazy"
    />
    <span
      v-else
      class="note-symbol"
      :class="'note-' + note.family.toLowerCase()"
      ><AppIcon name="leaf"
    /></span>
    <span class="note-family">{{ note.family }}</span>
    <h3>{{ note.name }}</h3>
    <p>{{ note.description }}</p>
    <span class="text-button"
      >Explore {{ count }} {{ count === 1 ? "fragrance" : "fragrances" }}</span
    >
  </button>
</template>
