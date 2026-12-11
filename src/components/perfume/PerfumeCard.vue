<script>
import PerfumeMetrics from "./PerfumeMetrics.vue";
import AppIcon from "../AppIcon.vue";
export default {
  components: { AppIcon, PerfumeMetrics },
  props: {
    perfume: Object,
    favorite: Boolean,
    toTry: Boolean,
    compared: Boolean,
  },
  emits: ["open", "favorite", "try", "compare"],
  data() {
    return { imageFailed: false };
  },
};
</script>

<template>
  <article class="perfume-card">
    <div class="perfume-visual">
      <span class="perfume-badge">{{
        $t(perfume.type === "niche" ? "NICHE" : "DESIGNER")
      }}</span>
      <button
        class="card-favorite"
        :class="{ active: favorite }"
        :aria-label="
          $t(favorite ? 'Retirer des favoris :' : 'Ajouter aux favoris :') +
          ' ' +
          perfume.name
        "
        :aria-pressed="favorite"
        @click="$emit('favorite', perfume.id)"
      >
        <AppIcon name="heart" />
      </button>
      <button
        class="perfume-image-button"
        :aria-label="$t('Découvrir') + ' ' + perfume.name"
        @click="$emit('open', perfume)"
      >
        <img
          v-if="!imageFailed"
          class="perfume-image"
          :src="perfume.image"
          :alt="$t('Flacon') + ' ' + perfume.brand + ' ' + perfume.name"
          loading="lazy"
          @error="imageFailed = true"
        />
        <span v-else class="bottle-fallback"
          ><AppIcon name="bottle" /><span>{{ perfume.brand }}</span></span
        >
      </button>
    </div>
    <div class="perfume-info">
      <p class="perfume-brand">{{ perfume.brand }}</p>
      <h3 class="perfume-name">
        <button @click="$emit('open', perfume)">{{ perfume.name }}</button>
      </h3>
      <p class="perfume-concentration">{{ $t(perfume.concentration) }}</p>
      <div class="accord-list">
        <span
          v-for="accord in perfume.accords.slice(0, 3)"
          :key="accord"
          class="accord-tag"
          >{{ $t(accord) }}</span
        >
      </div>
      <PerfumeMetrics :metrics="perfume.metrics" compact />
      <div class="card-actions">
        <button
          class="card-action"
          :class="{ active: toTry }"
          :aria-pressed="toTry"
          @click="$emit('try', perfume.id)"
        >
          <AppIcon :name="toTry ? 'check' : 'plus'" />{{
            $t(toTry ? "Dans ma liste" : "À tester")
          }}
        </button>
        <button
          class="card-action"
          :class="{ 'compare-active': compared }"
          :aria-pressed="compared"
          :aria-label="
            $t(compared ? 'Retirer du comparateur :' : 'Comparer :') +
            ' ' +
            perfume.name
          "
          @click="$emit('compare', perfume.id)"
        >
          <AppIcon name="compare" /><span>{{ $t("Comparer") }}</span>
        </button>
      </div>
    </div>
  </article>
</template>
