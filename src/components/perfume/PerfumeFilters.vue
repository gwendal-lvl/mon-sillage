<script>
import AppIcon from "../AppIcon.vue";
import { seasons, occasions } from "../../utils/discovery.js";
export default {
  components: { AppIcon },
  props: {
    filters: Object,
    brands: Array,
    notes: Array,
    accords: Array,
    catalogue: Array,
    families: Array,
    concentrations: Array,
  },
  emits: ["change", "reset"],
  data() {
    return { accordSearch: "", noteSearch: "", seasons, occasions };
  },
  computed: {
    visibleAccords() {
      return this.accords.filter((a) =>
        a.label.toLowerCase().includes(this.accordSearch.toLowerCase()),
      );
    },
    visibleNotes() {
      return this.notes.filter((n) =>
        n.name.toLowerCase().includes(this.noteSearch.toLowerCase()),
      );
    },
  },
  methods: {
    toggle(field, id) {
      const values = this.filters[field].includes(id)
        ? this.filters[field].filter((value) => value !== id)
        : [...this.filters[field], id];
      const changes = { [field]: values };
      // A note cannot be included and excluded at the same time.
      if (field === "notes")
        changes.excludedNotes = this.filters.excludedNotes.filter(
          (value) => value !== id,
        );
      if (field === "excludedNotes")
        changes.notes = this.filters.notes.filter((value) => value !== id);
      this.$emit("change", changes);
    },
    countAccord(id) {
      return this.catalogue.filter((p) => p.accordIds.includes(id)).length;
    },
  },
};
</script>
<template>
  <div class="advanced-filter-content">
    <div class="filter-panel-heading">
      <strong><AppIcon name="sliders" />Refine your discovery</strong
      ><button class="filter-clear" @click="$emit('reset')">Clear</button>
    </div>
    <fieldset class="filter-group">
      <legend class="filter-label">Category</legend>
      <label
        v-for="option in [
          { id: 'all', label: 'All fragrances' },
          { id: 'niche', label: 'Niche houses' },
          { id: 'designer', label: 'Designer fragrances' },
        ]"
        :key="option.id"
        class="filter-option"
        ><input
          type="radio"
          name="universe"
          :value="option.id"
          :checked="filters.type === option.id"
          @change="$emit('change', { type: option.id })"
        />{{ option.label }}</label
      >
    </fieldset>
    <div class="filter-group">
      <label class="filter-label" for="family-filter">Families</label
      ><select
        id="family-filter"
        class="filter-select"
        :value="filters.family"
        @change="$emit('change', { family: $event.target.value })"
      >
        <option value="">All families</option>
        <option v-for="family in families" :key="family" :value="family">
          {{ family }}
        </option>
      </select>
    </div>
    <div
      v-for="group in [
        { field: 'season', label: 'Season', options: seasons },
        { field: 'occasion', label: 'Occasion', options: occasions },
      ]"
      :key="group.field"
      class="filter-group"
    >
      <label class="filter-label" :for="group.field + '-filter'">{{
        group.label
      }}</label>
      <select
        :id="group.field + '-filter'"
        class="filter-select"
        :value="filters[group.field]"
        @change="$emit('change', { [group.field]: $event.target.value })"
      >
        <option value="">Any option</option>
        <option
          v-for="option in group.options"
          :key="option.id"
          :value="option.id"
        >
          {{ option.label }}
        </option>
      </select>
    </div>
    <p class="collection-notice">
      Editorial suggestions based on accords. Office advice requires a
      documented sillage level.
    </p>
    <details class="filter-group filter-disclosure" open>
      <summary class="filter-label">
        Accords and facets <span>{{ accords.length }}</span>
      </summary>
      <input
        v-model="accordSearch"
        class="filter-search"
        type="search"
        placeholder="Search for an accord…"
        aria-label="Search for an accord…"
      />
      <div class="filter-scroll">
        <label
          v-for="accord in visibleAccords"
          :key="accord.id"
          class="filter-option accord-option"
          ><input
            type="checkbox"
            :checked="filters.accords.includes(accord.id)"
            @change="toggle('accords', accord.id)"
          /><span
            class="accord-swatch"
            :style="{ background: accord.color }"
          ></span
          ><span>{{ accord.label }}</span
          ><small>{{ countAccord(accord.id) }}</small></label
        >
      </div>
      <select
        class="filter-select"
        aria-label="Accords and facets"
        :value="filters.accordMode"
        @change="$emit('change', { accordMode: $event.target.value })"
      >
        <option value="all">All selected accords</option>
        <option value="any">Any selected accord</option>
      </select>
    </details>
    <div class="filter-group">
      <label class="filter-label" for="brand-filter">The house</label
      ><select
        id="brand-filter"
        class="filter-select"
        :value="filters.brand"
        @change="$emit('change', { brand: $event.target.value })"
      >
        <option value="">All houses</option>
        <option v-for="brand in brands" :key="brand">{{ brand }}</option>
      </select>
    </div>
    <div class="filter-group">
      <label class="filter-label" for="concentration-filter"
        >Concentration</label
      ><select
        id="concentration-filter"
        class="filter-select"
        :value="filters.concentration"
        @change="$emit('change', { concentration: $event.target.value })"
      >
        <option value="">All concentrations</option>
        <option
          v-for="concentration in concentrations"
          :key="concentration"
          :value="concentration"
        >
          {{ concentration }}
        </option>
      </select>
    </div>
    <details class="filter-group filter-disclosure">
      <summary class="filter-label">The notes you love</summary>
      <input
        v-model="noteSearch"
        class="filter-search"
        type="search"
        placeholder="Search for a note…"
        aria-label="Search for a note…"
      />
      <div class="filter-scroll">
        <div
          v-for="note in visibleNotes"
          :key="note.id"
          class="note-filter-row"
        >
          <span>{{ note.name }}</span><button
            :class="{ active: filters.notes.includes(note.id) }"
            :aria-pressed="filters.notes.includes(note.id)"
            :aria-label="'Include' + ' ' + note.name"
            @click="toggle('notes', note.id)"
          >
            +</button
          ><button
            :class="{ excluded: filters.excludedNotes.includes(note.id) }"
            :aria-pressed="filters.excludedNotes.includes(note.id)"
            :aria-label="'Exclude' + ' ' + note.name"
            @click="toggle('excludedNotes', note.id)"
          >
            −
          </button>
        </div>
      </div>
      <label class="filter-option"
        ><input
          type="checkbox"
          :checked="filters.noteMode === 'all'"
          @change="
            $emit('change', { noteMode: $event.target.checked ? 'all' : 'any' })
          "
        />Contains all these notes</label
      >
    </details>
    <fieldset class="filter-group">
      <legend class="filter-label">Price per 100 ml (€)</legend>
      <div class="price-range">
        <label
          >Minimum<input
            type="number"
            inputmode="decimal"
            min="0"
            :value="filters.priceMin"
            @input="
              $emit('change', { priceMin: $event.target.value })
            " /></label
        ><label
          >Maximum<input
            type="number"
            inputmode="decimal"
            min="0"
            :value="filters.priceMax"
            @input="$emit('change', { priceMax: $event.target.value })"
        /></label>
      </div>
      <label class="filter-option"
        ><input
          type="checkbox"
          :checked="filters.hasPrice"
          @change="$emit('change', { hasPrice: $event.target.checked })"
        />Known prices only</label
      >
    </fieldset>
    <div class="filter-group">
      <label class="filter-label" for="longevity-filter"
        >Minimum longevity</label
      ><select
        id="longevity-filter"
        class="filter-select"
        :value="filters.minimumLongevity"
        @change="$emit('change', { minimumLongevity: $event.target.value })"
      >
        <option value="">All</option>
        <option
          v-for="(label, i) in [
            'Very short',
            'Short',
            'Moderate',
            'Long',
            'Very long',
          ]"
          :key="label"
          :value="i + 1"
        >
          {{ label }}
        </option></select
      ><label class="filter-label spaced-label" for="projection-filter"
        >Minimum projection</label
      ><select
        id="projection-filter"
        class="filter-select"
        :value="filters.minimumProjection"
        @change="$emit('change', { minimumProjection: $event.target.value })"
      >
        <option value="">All</option>
        <option
          v-for="(label, i) in [
            'Intimate',
            'Moderate',
            'Strong',
            'Very strong',
          ]"
          :key="label"
          :value="i + 1"
        >
          {{ label }}
        </option></select
      ><label class="filter-option"
        ><input
          type="checkbox"
          :checked="filters.hasPerformance"
          @change="$emit('change', { hasPerformance: $event.target.checked })"
        />Known performance only</label
      >
    </div>
    <div class="filter-group">
      <label class="filter-label" for="collection-filter">In my journal</label
      ><select
        id="collection-filter"
        class="filter-select"
        :value="filters.collection"
        @change="$emit('change', { collection: $event.target.value })"
      >
        <option value="all">Full catalogue</option>
        <option value="favorites">My favourites</option>
        <option value="toTry">To try</option>
        <option value="owned">I own</option>
      </select>
    </div>
  </div>
</template>
