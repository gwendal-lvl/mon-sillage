<script>
import AppIcon from "../components/AppIcon.vue";
import PerfumeCard from "../components/perfume/PerfumeCard.vue";
import PerfumeFilters from "../components/perfume/PerfumeFilters.vue";
import { seasons, occasions, edits } from "../utils/discovery.js";

export default {
  components: { AppIcon, PerfumeCard, PerfumeFilters },
  props: {
    perfumes: Array,
    catalogue: Array,
    accords: Array,
    families: Array,
    concentrations: Array,
    totalCount: Number,
    brandCount: Number,
    filters: Object,
    brands: Array,
    notes: Array,
    collection: Object,
    compareIds: Array,
  },
  emits: ["change", "reset", "open", "favorite", "try", "compare", "navigate"],
  data() {
    return { filtersOpen: false, visibleLimit: 24, pageSize: 24, edits };
  },
  watch: {
    filters: {
      deep: true,
      handler() {
        this.visibleLimit = Number(this.pageSize);
      },
    },
    pageSize() {
      this.visibleLimit = Number(this.pageSize);
    },
  },
  computed: {
    activeCriteria() {
      const items = [];
      const add = (field, label, value) => items.push({ field, label, value });
      for (const [field, options] of [
        ["season", seasons],
        ["occasion", occasions],
        ["edit", edits],
      ]) {
        const option = options.find((o) => o.id === this.filters[field]);
        if (option) add(field, this.$t(option.label));
      }
      for (const field of ["search", "family", "brand", "concentration"]) {
        if (this.filters[field]) add(field, this.$t(this.filters[field]));
      }
      if (this.filters.type !== "all")
        add(
          "type",
          this.$t(this.filters.type === "niche" ? "Niche" : "Designer"),
        );
      if (this.filters.collection !== "all")
        add(
          "collection",
          this.$t(
            {
              favorites: "Mes favoris",
              toTry: "À tester",
              owned: "Je possède",
            }[this.filters.collection],
          ),
        );
      for (const id of this.filters.accords)
        add(
          "accords",
          this.$accordLabel(this.accords.find((a) => a.id === id)),
          id,
        );
      for (const field of ["notes", "excludedNotes"]) {
        for (const id of this.filters[field])
          add(
            field,
            (field === "excludedNotes" ? "− " : "+ ") +
              this.$noteLabel(this.notes.find((n) => n.id === id)),
            id,
          );
      }
      for (const [field, label] of [
        ["priceMin", "Minimum"],
        ["priceMax", "Maximum"],
        ["minimumLongevity", "Tenue minimale"],
        ["minimumProjection", "Projection minimale"],
      ]) {
        if (this.filters[field] !== "") {
          let value = this.filters[field];
          if (field === "minimumLongevity")
            value = this.$t(
              ["", "Très courte", "Courte", "Moyenne", "Longue", "Très longue"][
                Number(value)
              ],
            );
          else if (field === "minimumProjection")
            value = this.$t(
              ["", "Intime", "Modérée", "Forte", "Très forte"][Number(value)],
            );
          else
            value =
              new Intl.NumberFormat(document.documentElement.lang, {
                style: "currency",
                currency: "EUR",
              }).format(Number(value)) + " / 100 ml";
          add(field, this.$t(label) + ": " + value);
        }
      }
      for (const [field, label] of [
        ["hasPrice", "Prix connu uniquement"],
        ["hasPerformance", "Performances renseignées"],
      ])
        if (this.filters[field]) add(field, this.$t(label));
      return items;
    },
  },
  methods: {
    applyMobileFilters() {
      this.filtersOpen = false;
      this.$nextTick(() =>
        this.$refs.results.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      );
    },
    removeCriterion(item) {
      let value = "";
      if (Array.isArray(this.filters[item.field]))
        value = this.filters[item.field].filter((id) => id !== item.value);
      else if (typeof this.filters[item.field] === "boolean") value = false;
      else if (["type", "collection"].includes(item.field)) value = "all";
      this.$emit("change", { [item.field]: value });
    },
    explore() {
      this.$refs.catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    },
  },
};
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="eyebrow">
        <span class="eyebrow-line"></span
        >{{ $t("LE CARNET DES DÉCOUVERTES OLFACTIVES") }}
      </p>
      <h1 id="hero-title" class="hero-title">
        {{ $t("Le parfum,") }}<br />{{ $t("à votre") }}
        <em>{{ $t("image.") }}</em>
      </h1>
      <p class="hero-description">
        {{ $t("Une note vous attire. Un accord vous intrigue.") }}<br />{{
          $t(
            "Explorez, comparez et trouvez les parfums qui racontent votre histoire.",
          )
        }}
      </p>
      <div class="hero-actions">
        <button class="button primary" @click="explore">
          {{ $t("Explorer les parfums") }}</button><button
          class="button secondary"
          @click="$emit('navigate', 'quiz')"
        >
          <AppIcon name="sparkle" />{{ $t("Trouver mon parfum") }}
        </button>
      </div>
      <div class="hero-stat">
        <span class="stat-ornament"><AppIcon name="leaf" /></span>
        <p>
          <strong
            >{{ totalCount }} {{ $t("parfums,") }} {{ brandCount }}
            {{ $t("maisons.") }}</strong
          ><br /><span>{{
            $t("Et autant de belles rencontres à faire.")
          }}</span>
        </p>
      </div>
    </div>
    <div class="hero-image">
      <img
        src="/images/editorial.jpg"
        :alt="
          $t(
            'Flacon de parfum ambré posé sur un textile clair, dans une lumière douce',
          )
        "
        fetchpriority="high"
      />
      <div class="hero-image-caption">
        <span>{{ $t("LAISSEZ PARLER VOTRE NEZ") }}</span>
        <p>
          {{ $t("Une fragrance.") }}<br />{{
            $t("Une nouvelle facette de vous.")
          }}
        </p>
      </div>
      <span class="hero-decoration">{{ $t("L'art de se découvrir") }}</span>
    </div>
  </section>

  <section
    ref="catalog"
    id="catalogue"
    class="catalog-section"
    aria-labelledby="catalogue-title"
  >
    <div
      class="thematic-edits"
      role="group"
      :aria-label="$t('Sélections à découvrir')"
    >
      <button
        v-for="edit in edits"
        :key="edit.id"
        class="edit-card"
        :class="{ active: filters.edit === edit.id }"
        :aria-pressed="filters.edit === edit.id"
        @click="
          $emit('change', { edit: filters.edit === edit.id ? '' : edit.id })
        "
      >
        {{ $t(edit.label) }} <span>↗</span>
      </button>
    </div>
    <div class="section-heading">
      <div>
        <p class="section-kicker">{{ $t("VOTRE PROCHAINE RENCONTRE") }}</p>
        <h2 id="catalogue-title" class="section-title">
          {{ $t("Des sillages à explorer") }}
        </h2>
      </div>
      <p class="section-subtitle">
        {{ $t("Les grands classiques. Les maisons singulières.") }}<br />{{
          $t("Et peut-être votre prochain coup de cœur.")
        }}
      </p>
    </div>
    <div class="catalog-toolbar">
      <label class="search-field"
        ><AppIcon name="search" /><input
          type="search"
          :aria-label="$t('Rechercher un parfum ou une maison')"
          :placeholder="$t('Un parfum, une maison, une envie…')"
          :value="filters.search"
          @input="$emit('change', { search: $event.target.value })" /></label
      ><button
        class="filter-toggle button secondary"
        :aria-expanded="filtersOpen"
        @click="filtersOpen = !filtersOpen"
      >
        <AppIcon name="sliders" />{{ $t("Filtres") }}</button
      ><span class="result-count"
        >{{ perfumes.length }}
        {{ $t(perfumes.length === 1 ? "parfum" : "parfums") }}
        {{ $t("à découvrir") }}</span
      >
    </div>
    <div v-if="activeCriteria.length" class="active-filter-summary">
      <strong>{{ $t("Critères actifs") }} · {{ activeCriteria.length }}</strong
      ><button
        v-for="item in activeCriteria"
        :key="item.field + ':' + (item.value || '')"
        class="chip"
        :aria-label="$t('Retirer le critère') + ' ' + item.label"
        @click="removeCriterion(item)"
      >
        {{ item.label }} ×</button
      ><button class="text-button" @click="$emit('reset')">
        {{ $t("Réinitialiser") }}
      </button>
    </div>
    <div class="catalog-layout">
      <aside
        class="filter-panel"
        :class="{ 'is-open': filtersOpen }"
        :aria-label="$t('Filtres du catalogue')"
      >
        <PerfumeFilters
          :filters="filters"
          :brands="brands"
          :notes="notes"
          :accords="accords"
          :catalogue="catalogue"
          :families="families"
          :concentrations="concentrations"
          @change="$emit('change', $event)"
          @reset="$emit('reset')"
        />
        <button class="filter-apply button primary" @click="applyMobileFilters">
          {{ $t("Voir les résultats") }} · {{ perfumes.length }}
        </button>
      </aside>
      <div ref="results" class="catalog-main">
        <div class="catalog-tabs">
          <div
            class="catalog-tab-list"
            role="group"
            :aria-label="$t('Univers du catalogue')"
          >
            <button
              v-for="tab in [
                { id: 'all', label: 'Tout explorer' },
                { id: 'niche', label: 'Niche' },
                { id: 'designer', label: 'Designer' },
              ]"
              :key="tab.id"
              class="tab-button"
              :class="{ active: filters.type === tab.id }"
              :aria-pressed="filters.type === tab.id"
              @click="$emit('change', { type: tab.id })"
            >
              {{ $t(tab.label) }}
            </button>
          </div>
          <select
            class="sort-select"
            :aria-label="$t('Trier les parfums')"
            :value="filters.sort"
            @change="$emit('change', { sort: $event.target.value })"
          >
            <option value="selection">{{ $t("Notre sélection") }}</option>
            <option value="name">{{ $t("Nom : A à Z") }}</option>
            <option value="name-desc">{{ $t("Nom : Z à A") }}</option>
            <option value="brand-desc">{{ $t("Maison : Z à A") }}</option>
            <option value="price-asc">
              {{ $t("Prix du flacon croissant") }}
            </option>
            <option value="price-desc">
              {{ $t("Prix du flacon décroissant") }}
            </option>
            <option value="price100-asc">
              {{ $t("Prix / 100 ml croissant") }}
            </option>
            <option value="price100-desc">
              {{ $t("Prix / 100 ml décroissant") }}
            </option>
            <option value="longevity-desc">
              {{ $t("Tenue : plus longue d’abord") }}
            </option>
            <option value="longevity-asc">
              {{ $t("Tenue : plus courte d’abord") }}
            </option>
            <option value="projection-desc">
              {{ $t("Projection : plus forte d’abord") }}
            </option>
            <option value="projection-asc">
              {{ $t("Projection : plus discrète d’abord") }}
            </option>
            <option value="brand">{{ $t("Maison : A à Z") }}</option>
          </select>
        </div>
        <p class="catalogue-data-note">
          {{ $t("Relevés disponibles") }} :
          {{ catalogue.filter((p) => p.metrics.price).length }}
          {{ $t("prix") }} ·
          {{
            catalogue.filter((p) => p.metrics.longevity && p.metrics.projection)
              .length
          }}
          {{ $t("profils de tenue et sillage") }} / {{ catalogue.length }}.
          {{
            $t(
              "Prix, tenue et diffusion : seules les valeurs renseignées sont triées. Les données absentes restent à la fin.",
            )
          }}
        </p>
        <div v-if="perfumes.length" class="perfume-grid">
          <PerfumeCard
            v-for="perfume in perfumes.slice(0, visibleLimit)"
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
        <div v-if="perfumes.length" class="catalog-pagination">
          <p role="status">
            {{
              $t("{shown} sur {total} parfums affichés", {
                shown: Math.min(visibleLimit, perfumes.length),
                total: perfumes.length,
              })
            }}
          </p>
          <button
            v-if="visibleLimit < perfumes.length"
            class="button secondary"
            @click="visibleLimit += Number(pageSize)"
          >
            {{ $t("Voir plus de parfums") }}
          </button>
          <label
            >{{ $t("Par lot") }}
            <select
              v-model="pageSize"
              class="filter-select"
              :aria-label="$t('Parfums par lot')"
            >
              <option :value="24">24</option>
              <option :value="48">48</option>
              <option :value="10000">{{ $t("Tout afficher") }}</option>
            </select></label
          >
        </div>
        <div v-else class="empty-state">
          <AppIcon name="search" />
          <h3>{{ $t("Aucun sillage pour ces critères") }}</h3>
          <p>
            {{ $t("Essayez une autre note ou élargissez votre sélection.") }}
          </p>
          <button class="button primary" @click="$emit('reset')">
            {{ $t("Réinitialiser les filtres") }}
          </button>
        </div>
      </div>
    </div>
  </section>
  <section class="discovery-banner">
    <div>
      <p class="section-kicker">{{ $t("SUIVEZ VOTRE CURIOSITÉ") }}</p>
      <h2>{{ $t("Tout commence par une note.") }}</h2>
      <p>
        {{
          $t(
            "De la fraîcheur d'une bergamote à la douceur d'une vanille : apprenez à mettre des mots sur ce que vous aimez.",
          )
        }}
      </p>
    </div>
    <button class="button secondary" @click="$emit('navigate', 'notes')">
      <AppIcon name="leaf" />{{ $t("Explorer les notes") }}
    </button>
  </section>
</template>
