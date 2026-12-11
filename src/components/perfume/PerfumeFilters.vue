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
        this.$accordLabel(a)
          .toLowerCase()
          .includes(this.accordSearch.toLowerCase()),
      );
    },
    visibleNotes() {
      return this.notes.filter((n) =>
        this.$noteLabel(n)
          .toLowerCase()
          .includes(this.noteSearch.toLowerCase()),
      );
    },
  },
  methods: {
    toggle(field, id) {
      const values = this.filters[field].includes(id)
        ? this.filters[field].filter((value) => value !== id)
        : [...this.filters[field], id];
      const changes = { [field]: values };
      // Une note ne peut pas être simultanément demandée et exclue.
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
      <strong
        ><AppIcon name="sliders" />{{ $t("Affiner la découverte") }}</strong
      ><button class="filter-clear" @click="$emit('reset')">
        {{ $t("Effacer") }}
      </button>
    </div>
    <fieldset class="filter-group">
      <legend class="filter-label">{{ $t("L'univers") }}</legend>
      <label
        v-for="option in [
          { id: 'all', label: 'Tous les parfums' },
          { id: 'niche', label: 'Maisons de niche' },
          { id: 'designer', label: 'Parfums designer' },
        ]"
        :key="option.id"
        class="filter-option"
        ><input
          type="radio"
          name="universe"
          :value="option.id"
          :checked="filters.type === option.id"
          @change="$emit('change', { type: option.id })"
        />{{ $t(option.label) }}</label
      >
    </fieldset>
    <div class="filter-group">
      <label class="filter-label" for="family-filter">{{
        $t("Familles")
      }}</label><select
        id="family-filter"
        class="filter-select"
        :value="filters.family"
        @change="$emit('change', { family: $event.target.value })"
      >
        <option value="">{{ $t("Toutes les familles") }}</option>
        <option v-for="family in families" :key="family" :value="family">
          {{ $t(family) }}
        </option>
      </select>
    </div>
    <div
      v-for="group in [
        { field: 'season', label: 'Saison', options: seasons },
        { field: 'occasion', label: 'Occasion', options: occasions },
      ]"
      :key="group.field"
      class="filter-group"
    >
      <label class="filter-label" :for="group.field + '-filter'">{{
        $t(group.label)
      }}</label>
      <select
        :id="group.field + '-filter'"
        class="filter-select"
        :value="filters[group.field]"
        @change="$emit('change', { [group.field]: $event.target.value })"
      >
        <option value="">{{ $t("Toutes les possibilités") }}</option>
        <option
          v-for="option in group.options"
          :key="option.id"
          :value="option.id"
        >
          {{ $t(option.label) }}
        </option>
      </select>
    </div>
    <p class="collection-notice">
      {{
        $t(
          "Suggestions éditoriales selon les accords. Le conseil bureau nécessite un sillage renseigné.",
        )
      }}
    </p>
    <details class="filter-group filter-disclosure" open>
      <summary class="filter-label">
        {{ $t("Accords et facettes") }} <span>{{ accords.length }}</span>
      </summary>
      <input
        v-model="accordSearch"
        class="filter-search"
        type="search"
        :placeholder="$t('Rechercher un accord…')"
        :aria-label="$t('Rechercher un accord…')"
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
          ><span>{{ $accordLabel(accord) }}</span
          ><small>{{ countAccord(accord.id) }}</small></label
        >
      </div>
      <select
        class="filter-select"
        :aria-label="$t('Accords et facettes')"
        :value="filters.accordMode"
        @change="$emit('change', { accordMode: $event.target.value })"
      >
        <option value="all">{{ $t("Tous les accords sélectionnés") }}</option>
        <option value="any">{{ $t("Au moins un accord sélectionné") }}</option>
      </select>
    </details>
    <div class="filter-group">
      <label class="filter-label" for="brand-filter">{{
        $t("La maison")
      }}</label><select
        id="brand-filter"
        class="filter-select"
        :value="filters.brand"
        @change="$emit('change', { brand: $event.target.value })"
      >
        <option value="">{{ $t("Toutes les maisons") }}</option>
        <option v-for="brand in brands" :key="brand">{{ brand }}</option>
      </select>
    </div>
    <div class="filter-group">
      <label class="filter-label" for="concentration-filter">{{
        $t("Concentration")
      }}</label><select
        id="concentration-filter"
        class="filter-select"
        :value="filters.concentration"
        @change="$emit('change', { concentration: $event.target.value })"
      >
        <option value="">{{ $t("Toutes les concentrations") }}</option>
        <option
          v-for="concentration in concentrations"
          :key="concentration"
          :value="concentration"
        >
          {{ $t(concentration) }}
        </option>
      </select>
    </div>
    <details class="filter-group filter-disclosure">
      <summary class="filter-label">
        {{ $t("Les notes que vous aimez") }}
      </summary>
      <input
        v-model="noteSearch"
        class="filter-search"
        type="search"
        :placeholder="$t('Rechercher une note…')"
        :aria-label="$t('Rechercher une note…')"
      />
      <div class="filter-scroll">
        <div
          v-for="note in visibleNotes"
          :key="note.id"
          class="note-filter-row"
        >
          <span>{{ $noteLabel(note) }}</span><button
            :class="{ active: filters.notes.includes(note.id) }"
            :aria-pressed="filters.notes.includes(note.id)"
            :aria-label="$t('Inclure') + ' ' + $noteLabel(note)"
            @click="toggle('notes', note.id)"
          >
            +</button
          ><button
            :class="{ excluded: filters.excludedNotes.includes(note.id) }"
            :aria-pressed="filters.excludedNotes.includes(note.id)"
            :aria-label="$t('Exclure') + ' ' + $noteLabel(note)"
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
        />{{ $t("Contient toutes ces notes") }}</label
      >
    </details>
    <fieldset class="filter-group">
      <legend class="filter-label">{{ $t("Prix pour 100 ml (€)") }}</legend>
      <div class="price-range">
        <label
          >{{ $t("Minimum")
          }}<input
            type="number"
            inputmode="decimal"
            min="0"
            :value="filters.priceMin"
            @input="
              $emit('change', { priceMin: $event.target.value })
            " /></label
        ><label
          >{{ $t("Maximum")
          }}<input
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
        />{{ $t("Prix connu uniquement") }}</label
      >
    </fieldset>
    <div class="filter-group">
      <label class="filter-label" for="longevity-filter">{{
        $t("Tenue minimale")
      }}</label><select
        id="longevity-filter"
        class="filter-select"
        :value="filters.minimumLongevity"
        @change="$emit('change', { minimumLongevity: $event.target.value })"
      >
        <option value="">{{ $t("Toutes") }}</option>
        <option
          v-for="(label, i) in [
            'Très courte',
            'Courte',
            'Moyenne',
            'Longue',
            'Très longue',
          ]"
          :key="label"
          :value="i + 1"
        >
          {{ $t(label) }}
        </option></select
      ><label class="filter-label spaced-label" for="projection-filter">{{
        $t("Projection minimale")
      }}</label
      ><select
        id="projection-filter"
        class="filter-select"
        :value="filters.minimumProjection"
        @change="$emit('change', { minimumProjection: $event.target.value })"
      >
        <option value="">{{ $t("Toutes") }}</option>
        <option
          v-for="(label, i) in ['Intime', 'Modérée', 'Forte', 'Très forte']"
          :key="label"
          :value="i + 1"
        >
          {{ $t(label) }}
        </option></select
      ><label class="filter-option"
        ><input
          type="checkbox"
          :checked="filters.hasPerformance"
          @change="$emit('change', { hasPerformance: $event.target.checked })"
        />{{ $t("Performances renseignées") }}</label
      >
    </div>
    <div class="filter-group">
      <label class="filter-label" for="collection-filter">{{
        $t("Dans mon carnet")
      }}</label><select
        id="collection-filter"
        class="filter-select"
        :value="filters.collection"
        @change="$emit('change', { collection: $event.target.value })"
      >
        <option value="all">{{ $t("Tout le catalogue") }}</option>
        <option value="favorites">{{ $t("Mes favoris") }}</option>
        <option value="toTry">{{ $t("À tester") }}</option>
        <option value="owned">{{ $t("Je possède") }}</option>
      </select>
    </div>
  </div>
</template>
