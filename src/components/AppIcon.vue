<script>
// Petites icônes SVG locales : aucune bibliothèque supplémentaire.
const paths = {
  heart:
    "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z",
  search: "M21 21l-4.8-4.8M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Z",
  compare: "M8 3v18M16 3v18M4 7h8M12 17h8M5 4l3-3 3 3M13 20l3 3 3-3",
  close: "M6 6l12 12M6 18 18 6",
  plus: "M12 5v14M5 12h14",
  check: "M5 12l4 4L19 6",
  bottle: "M8 8h8l2 3v9H6v-9l2-3ZM9 3h6v5H9zM9 14h6",
  leaf: "M20 4C9 2 3 8 5 15s15 4 15-11ZM5 20 16 9",
  sliders: "M4 7h16M4 17h16M9 4v6M15 14v6",
  sparkle: "m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z",
};
export default {
  props: { name: String },
  computed: {
    path() {
      return paths[this.name] || paths.bottle;
    },
  },
};
</script>

<template>
  <svg
    class="app-icon"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="path" />
  </svg>
</template>
