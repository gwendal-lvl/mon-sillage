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
        perfume.type === "niche" ? "NICHE" : "DESIGNER"
      }}</span>
      <button
        class="card-favorite"
        :class="{ active: favorite }"
        :aria-label="
          (favorite ? 'Remove from favourites:' : 'Add to favourites:') +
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
        :aria-label="'Discover' + ' ' + perfume.name"
        @click="$emit('open', perfume)"
      >
        <img
          v-if="!imageFailed"
          class="perfume-image"
          :src="perfume.image"
          :alt="'Bottle' + ' ' + perfume.brand + ' ' + perfume.name"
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
      <p class="perfume-concentration">{{ perfume.concentration }}</p>
      <div class="accord-list">
        <span
          v-for="accord in perfume.accords.slice(0, 3)"
          :key="accord"
          class="accord-tag"
          >{{ accord }}</span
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
            toTry ? "On my list" : "To try"
          }}
        </button>
        <button
          class="card-action"
          :class="{ 'compare-active': compared }"
          :aria-pressed="compared"
          :aria-label="
            (compared ? 'Remove from comparison:' : 'Compare:') +
            ' ' +
            perfume.name
          "
          @click="$emit('compare', perfume.id)"
        >
          <AppIcon name="compare" /><span>Compare</span>
        </button>
      </div>
    </div>
  </article>
</template>
