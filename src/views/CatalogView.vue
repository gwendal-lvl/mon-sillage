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
        if (option) add(field, option.label);
      }
      for (const field of ["search", "family", "brand", "concentration"]) {
        if (this.filters[field]) add(field, this.filters[field]);
      }
      if (this.filters.type !== "all")
        add("type", this.filters.type === "niche" ? "Niche" : "Designer");
      if (this.filters.collection !== "all")
        add(
          "collection",
          {
            favorites: "My favourites",
            toTry: "To try",
            owned: "I own",
          }[this.filters.collection],
        );
      for (const id of this.filters.accords)
        add("accords", this.accords.find((a) => a.id === id).label, id);
      for (const field of ["notes", "excludedNotes"]) {
        for (const id of this.filters[field])
          add(
            field,
            (field === "excludedNotes" ? "− " : "+ ") +
              this.notes.find((n) => n.id === id).name,
            id,
          );
      }
      for (const [field, label] of [
        ["priceMin", "Minimum"],
        ["priceMax", "Maximum"],
        ["minimumLongevity", "Minimum longevity"],
        ["minimumProjection", "Minimum projection"],
      ]) {
        if (this.filters[field] !== "") {
          let value = this.filters[field];
          if (field === "minimumLongevity")
            value = [
              "",
              "Very short",
              "Short",
              "Moderate",
              "Long",
              "Very long",
            ][Number(value)];
          else if (field === "minimumProjection")
            value = ["", "Intimate", "Moderate", "Strong", "Very strong"][
              Number(value)
            ];
          else
            value =
              new Intl.NumberFormat("en-GB", {
                style: "currency",
                currency: "EUR",
              }).format(Number(value)) + " / 100 ml";
          add(field, label + ": " + value);
        }
      }
      for (const [field, label] of [
        ["hasPrice", "Known prices only"],
        ["hasPerformance", "Known performance only"],
      ])
        if (this.filters[field]) add(field, label);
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
        <span class="eyebrow-line"></span>A JOURNAL OF FRAGRANCE DISCOVERIES
      </p>
      <h1 id="hero-title" class="hero-title">
        A fragrance,<br />uniquely
        <em>yours.</em>
      </h1>
      <p class="hero-description">
        A note draws you in. An accord sparks your curiosity.<br />Explore,
        compare and find the fragrances that tell your story.
      </p>
      <div class="hero-actions">
        <button class="button primary" @click="explore">
          Explore the fragrances</button
        ><button class="button secondary" @click="$emit('navigate', 'quiz')">
          <AppIcon name="sparkle" />Find my fragrance
        </button>
      </div>
      <div class="hero-stat">
        <span class="stat-ornament"><AppIcon name="leaf" /></span>
        <p>
          <strong>{{ totalCount }} fragrances, {{ brandCount }} houses.</strong
          ><br /><span>And so many beautiful discoveries to make.</span>
        </p>
      </div>
    </div>
    <div class="hero-image">
      <img
        src="/images/editorial.jpg"
        :alt="'An amber perfume bottle on pale fabric in soft light'"
        fetchpriority="high"
      />
      <div class="hero-image-caption">
        <span>LET YOUR NOSE LEAD THE WAY</span>
        <p>One fragrance.<br />A new side of you.</p>
      </div>
      <span class="hero-decoration">The art of self-discovery</span>
    </div>
  </section>

  <section
    ref="catalog"
    id="catalogue"
    class="catalog-section"
    aria-labelledby="catalogue-title"
  >
    <div class="thematic-edits" role="group" aria-label="Selections to explore">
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
        {{ edit.label }} <span>↗</span>
      </button>
    </div>
    <div class="section-heading">
      <div>
        <p class="section-kicker">YOUR NEXT DISCOVERY</p>
        <h2 id="catalogue-title" class="section-title">
          Discover a world of scent
        </h2>
      </div>
      <p class="section-subtitle">
        The timeless classics. The distinctive houses.<br />And perhaps your
        next great love.
      </p>
    </div>
    <div class="catalog-toolbar">
      <label class="search-field"
        ><AppIcon name="search" /><input
          type="search"
          aria-label="Search for a fragrance or a house"
          placeholder="A fragrance, a house, a feeling…"
          :value="filters.search"
          @input="$emit('change', { search: $event.target.value })" /></label
      ><button
        class="filter-toggle button secondary"
        :aria-expanded="filtersOpen"
        @click="filtersOpen = !filtersOpen"
      >
        <AppIcon name="sliders" />Filters</button
      ><span class="result-count"
        >{{ perfumes.length }}
        {{ perfumes.length === 1 ? "fragrance" : "fragrances" }}
        to discover</span
      >
    </div>
    <div v-if="activeCriteria.length" class="active-filter-summary">
      <strong>Active filters · {{ activeCriteria.length }}</strong
      ><button
        v-for="item in activeCriteria"
        :key="item.field + ':' + (item.value || '')"
        class="chip"
        :aria-label="'Remove filter' + ' ' + item.label"
        @click="removeCriterion(item)"
      >
        {{ item.label }} ×</button
      ><button class="text-button" @click="$emit('reset')">Reset</button>
    </div>
    <div class="catalog-layout">
      <aside
        class="filter-panel"
        :class="{ 'is-open': filtersOpen }"
        aria-label="Catalogue filters"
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
          Show results · {{ perfumes.length }}
        </button>
      </aside>
      <div ref="results" class="catalog-main">
        <div class="catalog-tabs">
          <div
            class="catalog-tab-list"
            role="group"
            aria-label="Fragrance categories"
          >
            <button
              v-for="tab in [
                { id: 'all', label: 'Explore all' },
                { id: 'niche', label: 'Niche' },
                { id: 'designer', label: 'Designer' },
              ]"
              :key="tab.id"
              class="tab-button"
              :class="{ active: filters.type === tab.id }"
              :aria-pressed="filters.type === tab.id"
              @click="$emit('change', { type: tab.id })"
            >
              {{ tab.label }}
            </button>
          </div>
          <select
            class="sort-select"
            aria-label="Sort fragrances"
            :value="filters.sort"
            @change="$emit('change', { sort: $event.target.value })"
          >
            <option value="selection">Our selection</option>
            <option value="name">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
            <option value="brand-desc">House: Z to A</option>
            <option value="price-asc">Bottle price: low to high</option>
            <option value="price-desc">Bottle price: high to low</option>
            <option value="price100-asc">Price / 100 ml: low to high</option>
            <option value="price100-desc">Price / 100 ml: high to low</option>
            <option value="longevity-desc">Longevity: longest first</option>
            <option value="longevity-asc">Longevity: shortest first</option>
            <option value="projection-desc">Projection: strongest first</option>
            <option value="projection-asc">
              Projection: most discreet first
            </option>
            <option value="brand">House: A to Z</option>
          </select>
        </div>
        <p class="catalogue-data-note">
          Available records :
          {{ catalogue.filter((p) => p.metrics.price).length }}
          prices ·
          {{
            catalogue.filter((p) => p.metrics.longevity && p.metrics.projection)
              .length
          }}
          longevity and sillage profiles / {{ catalogue.length }}. Price,
          longevity and diffusion: only available values are ranked. Missing
          information stays at the end.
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
              $format("Showing {shown} of {total} fragrances", {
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
            Show more fragrances
          </button>
          <label
            >Per batch
            <select
              v-model="pageSize"
              class="filter-select"
              aria-label="Fragrances per batch"
            >
              <option :value="24">24</option>
              <option :value="48">48</option>
              <option :value="10000">Show all</option>
            </select></label
          >
        </div>
        <div v-else class="empty-state">
          <AppIcon name="search" />
          <h3>No fragrances match these filters</h3>
          <p>Try another note or broaden your selection.</p>
          <button class="button primary" @click="$emit('reset')">
            Reset filters
          </button>
        </div>
      </div>
    </div>
  </section>
  <section class="discovery-banner">
    <div>
      <p class="section-kicker">FOLLOW YOUR CURIOSITY</p>
      <h2>It all begins with a note.</h2>
      <p>
        From bright bergamot to soft vanilla: learn to put what you love into
        words.
      </p>
    </div>
    <button class="button secondary" @click="$emit('navigate', 'notes')">
      <AppIcon name="leaf" />Explore fragrance notes
    </button>
  </section>
</template>
