<script>
import AppIcon from "../AppIcon.vue";
export default {
  components: { AppIcon },
  props: {
    activePage: String,
    favoriteCount: Number,
    locale: { type: String, default: "fr" },
  },
  emits: ["navigate", "language"],
  data() {
    return {
      links: [
        { id: "catalog", label: "Explorer" },
        { id: "quiz", label: "Trouve ton parfum" },
        { id: "collection", label: "Ma collection" },
        { id: "compare", label: "Comparer" },
        { id: "notes", label: "Les notes" },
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
      :aria-label="$t('Mon Sillage, accueil')"
      @click.prevent="$emit('navigate', 'catalog')"
    >
      <span class="brand-mark"><AppIcon name="bottle" /></span>
      <span
        ><span class="brand-name"
          >mon sillage<span class="brand-dot">.</span></span
        ><span class="brand-tagline">{{
          $t("VOTRE CURIOSITÉ A DU NEZ")
        }}</span></span
      >
    </a>
    <nav class="main-nav" :aria-label="$t('Navigation principale')">
      <button
        v-for="link in links"
        :key="link.id"
        class="nav-button"
        :class="{ active: activePage === link.id }"
        :aria-current="activePage === link.id ? 'page' : undefined"
        @click="$emit('navigate', link.id)"
      >
        {{ $t(link.label) }}
      </button>
    </nav>
    <div class="header-tools">
      <div
        class="language-switch"
        role="group"
        :aria-label="$t('Langue du site')"
      >
        <button
          class="language-button"
          :class="{ active: locale === 'fr' }"
          :aria-pressed="locale === 'fr'"
          :aria-label="$t('Passer en français')"
          @click="$emit('language', 'fr')"
        >
          FR
        </button>
        <button
          class="language-button"
          :class="{ active: locale === 'en' }"
          :aria-pressed="locale === 'en'"
          :aria-label="$t('Passer en anglais')"
          @click="$emit('language', 'en')"
        >
          EN
        </button>
      </div>
      <button
        class="icon-button"
        :aria-label="$t('Voir mes favoris')"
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
  <nav class="mobile-nav" :aria-label="$t('Navigation mobile')">
    <button
      v-for="link in links"
      :key="link.id"
      class="nav-button"
      :class="{ active: activePage === link.id }"
      :aria-current="activePage === link.id ? 'page' : undefined"
      @click="$emit('navigate', link.id)"
    >
      {{ $t(link.label) }}
    </button>
  </nav>
</template>
