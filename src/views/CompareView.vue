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
      return note ? note.name : id.replaceAll("-", " ");
    },
    noteList(perfume, level) {
      return perfume[level]?.length
        ? perfume[level].map(this.noteName).join(", ")
        : "Not detailed by the source";
    },
  },
};
</script>

<template>
  <section class="page-intro">
    <p class="section-kicker">TWO FRAGRANCES, YOUR PERSPECTIVE</p>
    <h1 class="hero-title">The art of <em>comparison.</em></h1>
    <p class="hero-description">
      Bring two fragrances together. Explore what they share and what sets them
      apart.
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
        index === 0 ? "First fragrance" : "Second fragrance"
      }}</label><select
        :id="'compare-' + index"
        class="filter-select"
        :value="compareIds[index] || ''"
        @change="$emit('select', index, $event.target.value)"
      >
        <option value="">Choose a fragrance</option>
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
          :aria-label="'Open' + ' ' + perfume.name"
          @click="$emit('open', perfume)"
        >
          <img :src="perfume.image" :alt="perfume.name" />
        </button>
        <p class="perfume-brand">{{ perfume.brand }}</p>
        <h2 class="section-title">{{ perfume.name }}</h2>
        <p class="perfume-concentration">{{ perfume.concentration }}</p>
        <div class="compare-row">
          <strong>Family</strong><span>{{ perfume.family }}</span>
        </div>
        <div class="compare-row">
          <strong>Accords</strong
          ><span>{{
            perfume.accords.map((accord) => accord).join(" · ")
          }}</span>
        </div>
        <PerfumeMetrics :metrics="perfume.metrics" />
        <UsageProfile :perfume="perfume" />
        <AccordProfile
          :ids="perfume.accordIds"
          @select="$emit('accord', $event)"
        />
        <div v-if="perfume.noteStructure === 'undisclosed'" class="compare-row">
          <strong>Key notes</strong
          ><span>The house has not disclosed the notes.</span>
        </div>
        <template v-else-if="perfume.noteStructure === 'key'"
          ><div class="compare-row">
            <strong>Key notes</strong
            ><span>{{ noteList(perfume, "keyNotes") }}</span>
          </div>
          <p class="collection-notice">
            Selected key notes. See the source for details of the composition.
          </p></template
        ><template v-else
          ><div
            v-for="level in [
              { key: 'topNotes', name: 'Top' },
              { key: 'heartNotes', name: 'Heart' },
              { key: 'baseNotes', name: 'Base' },
            ]"
            :key="level.key"
            class="compare-row"
          >
            <strong>{{ level.name }}</strong><span>{{
              noteList(perfume, level.key)
            }}</span>
          </div></template
        ></template
      >
      <div v-else class="empty-state">
        <AppIcon name="bottle" />
        <p>Choose a fragrance from the list or the catalogue.</p>
      </div>
    </section>
  </div>
  <section v-if="selected[0] && selected[1]" class="shared-notes-panel">
    <p class="section-kicker">WHERE THEY MEET</p>
    <h2 class="section-title">The notes they share</h2>
    <div v-if="sharedNotes.length" class="filter-chips">
      <span v-for="id in sharedNotes" :key="id" class="chip shared-note">{{
        noteName(id)
      }}</span>
    </div>
    <p v-else>No shared notes among those listed.</p>
    <p class="collection-notice">
      Shared notes do not mean two fragrances smell alike. Their balance and
      accords make all the difference.
    </p>
    <div class="distinct-notes-grid">
      <div v-for="perfume in selected" :key="perfume.id">
        <h3>What distinguishes {{ perfume.name }}</h3>
        <p>
          {{
            getNotes(perfume)
              .filter((id) => !sharedNotes.includes(id))
              .map(noteName)
              .join(" · ") || "No distinctive note among the documented notes."
          }}
        </p>
      </div>
    </div>
  </section>
</template>
