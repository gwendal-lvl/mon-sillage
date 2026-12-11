<script>
import AppIcon from "../AppIcon.vue";
export default {
  components: { AppIcon },
  props: {
    activePage: String,
    favoriteCount: Number,
  },
  emits: ["navigate"],
  data() {
    return {
      links: [
        { id: "catalog", label: "Explore" },
        { id: "quiz", label: "Find your fragrance" },
        { id: "collection", label: "My collection" },
        { id: "compare", label: "Compare" },
        { id: "notes", label: "Fragrance notes" },
      ],
    };
  },
};
</script>

<template>
  <header class="site-header">
    <a
      class="brand"
      href="#catalog"
      aria-label="Mon Sillage, home"
      @click.prevent="$emit('navigate', 'catalog')"
    >
      <span class="brand-mark"><AppIcon name="bottle" /></span>
      <span
        ><span class="brand-name"
          >mon sillage<span class="brand-dot">.</span></span
        ><span class="brand-tagline">FOLLOW YOUR CURIOSITY</span></span
      >
    </a>
    <nav class="main-nav" aria-label="Main navigation">
      <button
        v-for="link in links"
        :key="link.id"
        class="nav-button"
        :class="{ active: activePage === link.id }"
        :aria-current="activePage === link.id ? 'page' : undefined"
        @click="$emit('navigate', link.id)"
      >
        {{ link.label }}
      </button>
    </nav>
    <div class="header-tools">
      <button
        class="icon-button"
        aria-label="View my favourites"
        @click="$emit('navigate', 'favorites')"
      >
        <AppIcon name="heart" /><span
          v-if="favoriteCount"
          class="count-badge"
          >{{ favoriteCount }}</span
        >
      </button>
    </div>
  </header>
  <nav class="mobile-nav" aria-label="Mobile navigation">
    <button
      v-for="link in links"
      :key="link.id"
      class="nav-button"
      :class="{ active: activePage === link.id }"
      :aria-current="activePage === link.id ? 'page' : undefined"
      @click="$emit('navigate', link.id)"
    >
      {{ link.label }}
    </button>
  </nav>
</template>
