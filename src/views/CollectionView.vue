<script>
import PerfumeCard from "../components/perfume/PerfumeCard.vue";
import AppIcon from "../components/AppIcon.vue";
import CollectionBackupPanel from "../components/perfume/CollectionBackupPanel.vue";
import { normalizeObservation } from "../utils/storage.js";
export default {
  components: { PerfumeCard, AppIcon, CollectionBackupPanel },
  props: {
    perfumes: Array,
    collection: Object,
    compareIds: Array,
    activeTab: String,
    observations: { type: Object, default: () => ({}) },
  },
  emits: ["tab", "open", "favorite", "try", "compare", "navigate", "restore"],
  data() {
    return {
      tabs: [
        { id: "favorites", label: "My favourites" },
        { id: "toTry", label: "To try" },
        { id: "owned", label: "I own" },
        { id: "journal", label: "Test journal" },
      ],
    };
  },
  computed: {
    selectedPerfumes() {
      const ids = this.collection[this.activeTab] || [];
      return this.perfumes.filter((perfume) => ids.includes(perfume.id));
    },
    journalEntries() {
      return this.perfumes
        .filter((perfume) => this.observations[perfume.id])
        .map((perfume) => ({
          perfume,
          observation: normalizeObservation(this.observations[perfume.id]),
        }))
        .filter(
          ({ observation: entry }) =>
            entry.rating !== "" ||
            entry.testedAt ||
            entry.comment.trim() ||
            entry.priceAmount !== "" ||
            entry.longevity !== "" ||
            entry.projection !== "",
        )
        .sort(
          (a, b) =>
            (b.observation.testedAt || b.observation.updatedAt).localeCompare(
              a.observation.testedAt || a.observation.updatedAt,
            ) || a.perfume.name.localeCompare(b.perfume.name, "en"),
        );
    },
  },
  methods: {
    tabCount(tab) {
      return tab === "journal"
        ? this.journalEntries.length
        : (this.collection[tab] || []).length;
    },
    formatDate(date) {
      return new Date(date + "T12:00:00").toLocaleDateString("en-GB");
    },
    formatNumber(value) {
      return Number(value).toLocaleString("en-GB");
    },
    metricLabel(value, type) {
      const labels =
        type === "longevity"
          ? ["Very short", "Short", "Moderate", "Long", "Very long"]
          : ["Intimate", "Moderate", "Strong", "Very strong"];
      return labels[value - 1];
    },
  },
};
</script>

<template>
  <section class="page-intro">
    <p class="section-kicker">A LITTLE MORE YOU</p>
    <h1 class="hero-title">Your personal <em>scent journal.</em></h1>
    <p class="hero-description">
      The fragrances you love, the ones that intrigue you and the ones by your
      side.
    </p>
    <p class="collection-notice">
      Your selection is saved in this browser, on this device.
    </p>
  </section>
  <CollectionBackupPanel
    :perfumes="perfumes"
    :collection="collection"
    :observations="observations"
    @restore="$emit('restore', $event)"
  />
  <div class="collection-tabs">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      class="tab-button"
      :class="{ active: activeTab === tab.id }"
      :aria-pressed="activeTab === tab.id"
      @click="$emit('tab', tab.id)"
    >
      {{ tab.label }}
      <span class="stat-pill">{{ tabCount(tab.id) }}</span>
    </button>
  </div>
  <section
    v-if="activeTab === 'journal'"
    class="test-journal"
    aria-labelledby="test-journal-title"
  >
    <div class="section-heading">
      <div>
        <p class="section-kicker">YOUR IMPRESSIONS</p>
        <h2 id="test-journal-title" class="section-title">Test journal</h2>
        <p class="section-subtitle">
          Your latest test of each perfume: a rating, a date and the impressions
          that remain.
        </p>
      </div>
    </div>
    <div v-if="journalEntries.length" class="journal-grid">
      <article
        v-for="entry in journalEntries"
        :key="entry.perfume.id"
        class="journal-entry"
      >
        <div class="journal-entry-heading">
          <div>
            <p class="perfume-brand">{{ entry.perfume.brand }}</p>
            <h3>
              <button
                class="text-button"
                type="button"
                @click="$emit('open', entry.perfume)"
              >
                {{ entry.perfume.name }}
              </button>
            </h3>
            <p class="perfume-concentration">
              {{ entry.perfume.concentration }}
            </p>
          </div>
          <span v-if="entry.observation.rating !== ''" class="journal-rating"
            >{{ formatNumber(entry.observation.rating)
            }}<small>/ 10</small></span
          >
        </div>
        <p class="journal-date">
          <template v-if="entry.observation.testedAt">{{
            $format("Tested on {date}", {
              date: formatDate(entry.observation.testedAt),
            })
          }}</template><template v-else>No test date recorded</template>
        </p>
        <p v-if="entry.observation.comment" class="journal-comment">
          {{ entry.observation.comment }}
        </p>
        <p v-else class="journal-comment-empty">No comment for this test.</p>
        <dl class="journal-metrics">
          <div v-if="entry.observation.longevity !== ''">
            <dt>My experience of longevity</dt>
            <dd>{{ metricLabel(entry.observation.longevity, "longevity") }}</dd>
          </div>
          <div v-if="entry.observation.projection !== ''">
            <dt>My experience of projection</dt>
            <dd>
              {{ metricLabel(entry.observation.projection, "projection") }}
            </dd>
          </div>
          <div v-if="entry.observation.priceAmount !== ''">
            <dt>Recorded price</dt>
            <dd>
              {{ formatNumber(entry.observation.priceAmount) }} € ·
              {{ formatNumber(entry.observation.volumeMl) }} ml
            </dd>
          </div>
        </dl>
        <button
          class="text-button"
          type="button"
          @click="$emit('open', entry.perfume)"
        >
          View perfume and edit my test
        </button>
      </article>
    </div>
    <div v-else class="empty-state">
      <AppIcon name="bottle" />
      <h2>Keep a record of your discoveries</h2>
      <p>
        Open a perfume, then “My test and observations” to add your rating, date
        and comment.
      </p>
      <button
        class="button primary"
        type="button"
        @click="$emit('navigate', 'catalog')"
      >
        Discover the fragrances
      </button>
    </div>
  </section>
  <div v-else-if="selectedPerfumes.length" class="perfume-grid collection-grid">
    <PerfumeCard
      v-for="perfume in selectedPerfumes"
      :key="perfume.id"
      :perfume="perfume"
      :favorite="collection.favorites.includes(perfume.id)"
      :to-try="collection.toTry.includes(perfume.id)"
      :compared="compareIds.includes(perfume.id)"
      @open="$emit('open', $event)"
      @favorite="$emit('favorite', $event)"
      @try="$emit('try', $event)"
      @compare="$emit('compare', $event)"
    />
  </div>
  <div v-else class="empty-state">
    <AppIcon :name="activeTab === 'favorites' ? 'heart' : 'bottle'" />
    <h2>Your story starts here</h2>
    <p v-if="activeTab === 'favorites'">
      Found a favourite? Tap the heart on a fragrance to find it here.
    </p>
    <p v-else-if="activeTab === 'toTry'">
      Add the fragrances that intrigue you with the “To try” button.
    </p>
    <p v-else>Open a fragrance and select “I own” to build your collection.</p>
    <button class="button primary" @click="$emit('navigate', 'catalog')">
      Discover the fragrances
    </button>
  </div>
</template>
