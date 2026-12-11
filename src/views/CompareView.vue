<script>
import PerfumeMetrics from "../components/perfume/PerfumeMetrics.vue";
import AccordProfile from "../components/perfume/AccordProfile.vue";
import AppIcon from "../components/AppIcon.vue";
import ComparisonAdvice from "../components/perfume/ComparisonAdvice.vue";
import UsageProfile from "../components/perfume/UsageProfile.vue";
import { allNotes } from "../utils/catalogue.js";
export default {
  components: {
    AppIcon,
    PerfumeMetrics,
    AccordProfile,
    ComparisonAdvice,
    UsageProfile,
  },
  props: { perfumes: Array, compareIds: Array, notes: Array },
  emits: ["select", "open", "navigate", "accord"],
  computed: {
    selected() {
      return [
        this.perfumes.find((p) => p.id === this.compareIds[0]),
        this.perfumes.find((p) => p.id === this.compareIds[1]),
      ];
    },
    sharedNotes() {
      if (!this.selected[0] || !this.selected[1]) return [];
      const first = this.getNotes(this.selected[0]);
      return [
        ...new Set(
          first.filter((id) => this.getNotes(this.selected[1]).includes(id)),
        ),
      ];
    },
  },
  methods: {
    getNotes(perfume) {
      return allNotes(perfume);
    },
    noteName(id) {
      const note = this.notes.find((entry) => entry.id === id);
      return note ? this.$noteLabel(note) : id.replaceAll("-", " ");
    },
    noteList(perfume, level) {
      return perfume[level]?.length
        ? perfume[level].map(this.noteName).join(", ")
        : this.$t("Non détaillées par la source");
    },
  },
};
</script>

<template>
  <section class="page-intro">
    <p class="section-kicker">{{ $t("DEUX SILLAGES, VOTRE REGARD") }}</p>
    <h1 class="hero-title">
      {{ $t("L'art de") }} <em>{{ $t("comparer.") }}</em>
    </h1>
    <p class="hero-description">
      {{
        $t(
          "Rapprochez deux parfums. Découvrez leurs points communs et ce qui les distingue.",
        )
      }}
    </p>
  </section>
  <ComparisonAdvice :selected="selected" />
  <div class="compare-layout">
    <section
      v-for="(perfume, index) in selected"
      :key="index"
      class="compare-column"
    >
      <label class="filter-label" :for="'compare-' + index">{{
        $t(index === 0 ? "Premier parfum" : "Second parfum")
      }}</label><select
        :id="'compare-' + index"
        class="filter-select"
        :value="compareIds[index] || ''"
        @change="$emit('select', index, $event.target.value)"
      >
        <option value="">{{ $t("Choisir un parfum") }}</option>
        <option
          v-for="option in perfumes"
          :key="option.id"
          :value="option.id"
          :disabled="compareIds[1 - index] === option.id"
        >
          {{ option.brand }} — {{ option.name }}
        </option></select
      ><template v-if="perfume"
        ><button
          class="compare-photo"
          :aria-label="$t('Ouvrir') + ' ' + perfume.name"
          @click="$emit('open', perfume)"
        >
          <img :src="perfume.image" :alt="perfume.name" />
        </button>
        <p class="perfume-brand">{{ perfume.brand }}</p>
        <h2 class="section-title">{{ perfume.name }}</h2>
        <p class="perfume-concentration">{{ $t(perfume.concentration) }}</p>
        <div class="compare-row">
          <strong>{{ $t("Famille") }}</strong><span>{{
            $t(perfume.family)
          }}</span>
        </div>
        <div class="compare-row">
          <strong>{{ $t("Accords") }}</strong><span>{{
            perfume.accords.map((accord) => $t(accord)).join(" · ")
          }}</span>
        </div>
        <PerfumeMetrics :metrics="perfume.metrics" />
        <UsageProfile :perfume="perfume" />
        <AccordProfile
          :ids="perfume.accordIds"
          @select="$emit('accord', $event)"
        />
        <div v-if="perfume.noteStructure === 'undisclosed'" class="compare-row">
          <strong>{{ $t("Notes clés") }}</strong><span>{{
            $t("Notes non dévoilées par la maison.")
          }}</span>
        </div>
        <template v-else-if="perfume.noteStructure === 'key'"
          ><div class="compare-row">
            <strong>{{ $t("Notes clés") }}</strong><span>{{
              noteList(perfume, "keyNotes")
            }}</span>
          </div>
          <p class="collection-notice">
            {{
              $t(
                "Sélection de notes clés. Consultez la source pour le détail de la composition.",
              )
            }}
          </p></template
        ><template v-else
          ><div
            v-for="level in [
              { key: 'topNotes', name: 'Tête' },
              { key: 'heartNotes', name: 'Cœur' },
              { key: 'baseNotes', name: 'Fond' },
            ]"
            :key="level.key"
            class="compare-row"
          >
            <strong>{{ $t(level.name) }}</strong><span>{{
              noteList(perfume, level.key)
            }}</span>
          </div></template
        ></template
      >
      <div v-else class="empty-state">
        <AppIcon name="bottle" />
        <p>
          {{ $t("Choisissez un parfum dans la liste ou depuis le catalogue.") }}
        </p>
      </div>
    </section>
  </div>
  <section v-if="selected[0] && selected[1]" class="shared-notes-panel">
    <p class="section-kicker">{{ $t("LEUR POINT DE RENCONTRE") }}</p>
    <h2 class="section-title">{{ $t("Les notes en commun") }}</h2>
    <div v-if="sharedNotes.length" class="filter-chips">
      <span v-for="id in sharedNotes" :key="id" class="chip shared-note">{{
        noteName(id)
      }}</span>
    </div>
    <p v-else>{{ $t("Aucune note commune parmi les notes renseignées.") }}</p>
    <p class="collection-notice">
      {{
        $t(
          "Des notes communes ne signifient pas que les parfums sentent identiquement. Le dosage et les accords font toute la différence.",
        )
      }}
    </p>
    <div class="distinct-notes-grid">
      <div v-for="perfume in selected" :key="perfume.id">
        <h3>{{ $t("Ce qui distingue") }} {{ perfume.name }}</h3>
        <p>
          {{
            getNotes(perfume)
              .filter((id) => !sharedNotes.includes(id))
              .map(noteName)
              .join(" · ") ||
            $t("Aucune note distinctive parmi les notes renseignées.")
          }}
        </p>
      </div>
    </div>
  </section>
</template>
