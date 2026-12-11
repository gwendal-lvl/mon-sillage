<script>
import PerfumeCard from "../components/perfume/PerfumeCard.vue";
import AppIcon from "../components/AppIcon.vue";
import CollectionBackupPanel from "../components/perfume/CollectionBackupPanel.vue";
import { normalizeObservation } from "../utils/storage.js";
import { language } from "../utils/i18n.js";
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
        { id: "favorites", label: "Mes favoris" },
        { id: "toTry", label: "À tester" },
        { id: "owned", label: "Je possède" },
        { id: "journal", label: "Journal de tests" },
      ],
      language,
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
            ) ||
            a.perfume.name.localeCompare(b.perfume.name, this.language.locale),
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
      return new Date(date + "T12:00:00").toLocaleDateString(
        this.language.locale === "en" ? "en-GB" : "fr-FR",
      );
    },
    formatNumber(value) {
      return Number(value).toLocaleString(
        this.language.locale === "en" ? "en-GB" : "fr-FR",
      );
    },
    metricLabel(value, type) {
      const labels =
        type === "longevity"
          ? ["Très courte", "Courte", "Moyenne", "Longue", "Très longue"]
          : ["Intime", "Modérée", "Forte", "Très forte"];
      return this.$t(labels[value - 1]);
    },
  },
};
</script>

<template>
  <section class="page-intro">
    <p class="section-kicker">{{ $t("UN PEU PLUS VOUS") }}</p>
    <h1 class="hero-title">
      {{ $t("Votre carnet") }} <em>{{ $t("olfactif.") }}</em>
    </h1>
    <p class="hero-description">
      {{
        $t(
          "Les parfums que vous aimez, ceux qui vous intriguent, ceux qui vous accompagnent.",
        )
      }}
    </p>
    <p class="collection-notice">
      {{
        $t(
          "Votre sélection est conservée dans ce navigateur, sur cet appareil.",
        )
      }}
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
      {{ $t(tab.label) }}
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
        <p class="section-kicker">{{ $t("VOTRE RESSENTI") }}</p>
        <h2 id="test-journal-title" class="section-title">
          {{ $t("Journal de tests") }}
        </h2>
        <p class="section-subtitle">
          {{
            $t(
              "Votre dernier essai pour chaque parfum : une note, une date et les mots qui restent.",
            )
          }}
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
              {{ $t(entry.perfume.concentration) }}
            </p>
          </div>
          <span v-if="entry.observation.rating !== ''" class="journal-rating"
            >{{ formatNumber(entry.observation.rating)
            }}<small>/ 10</small></span
          >
        </div>
        <p class="journal-date">
          <template v-if="entry.observation.testedAt">{{
            $t("Essayé le {date}", {
              date: formatDate(entry.observation.testedAt),
            })
          }}</template
          ><template v-else>{{ $t("Date d’essai non renseignée") }}</template>
        </p>
        <p v-if="entry.observation.comment" class="journal-comment">
          {{ entry.observation.comment }}
        </p>
        <p v-else class="journal-comment-empty">
          {{ $t("Aucun commentaire pour cet essai.") }}
        </p>
        <dl class="journal-metrics">
          <div v-if="entry.observation.longevity !== ''">
            <dt>{{ $t("Tenue ressentie") }}</dt>
            <dd>{{ metricLabel(entry.observation.longevity, "longevity") }}</dd>
          </div>
          <div v-if="entry.observation.projection !== ''">
            <dt>{{ $t("Projection ressentie") }}</dt>
            <dd>
              {{ metricLabel(entry.observation.projection, "projection") }}
            </dd>
          </div>
          <div v-if="entry.observation.priceAmount !== ''">
            <dt>{{ $t("Prix noté") }}</dt>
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
          {{ $t("Voir le parfum et modifier mon essai") }}
        </button>
      </article>
    </div>
    <div v-else class="empty-state">
      <AppIcon name="bottle" />
      <h2>{{ $t("Gardez une trace de vos découvertes") }}</h2>
      <p>
        {{
          $t(
            "Ouvrez un parfum, puis « Mon essai et mes observations » pour ajouter votre note, votre date et votre commentaire.",
          )
        }}
      </p>
      <button
        class="button primary"
        type="button"
        @click="$emit('navigate', 'catalog')"
      >
        {{ $t("Découvrir les parfums") }}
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
    <h2>{{ $t("Votre histoire commence ici") }}</h2>
    <p v-if="activeTab === 'favorites'">
      {{
        $t(
          "Un coup de cœur ? Touchez le cœur sur une fiche pour le retrouver ici.",
        )
      }}
    </p>
    <p v-else-if="activeTab === 'toTry'">
      {{
        $t(
          "Ajoutez les parfums qui vous intriguent avec le bouton « À tester ».",
        )
      }}
    </p>
    <p v-else>
      {{
        $t(
          "Ouvrez une fiche et choisissez « Je possède » pour composer votre collection.",
        )
      }}
    </p>
    <button class="button primary" @click="$emit('navigate', 'catalog')">
      {{ $t("Découvrir les parfums") }}
    </button>
  </div>
</template>
