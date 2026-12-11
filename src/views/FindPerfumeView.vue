<script>
import QuizQuestion from "../components/quiz/QuizQuestion.vue";
import PerfumeCard from "../components/perfume/PerfumeCard.vue";
import accords from "../data/accords.json";
import featured from "../data/quiz-options.json";
import { allNotes, normaliseText } from "../utils/catalogue.js";
import { recommendPerfumes } from "../utils/recommendations.js";
import { seasons, occasions } from "../utils/discovery.js";

export default {
  components: { QuizQuestion, PerfumeCard },
  props: {
    perfumes: Array,
    collection: Object,
    compareIds: Array,
    notes: Array,
  },
  emits: ["open", "favorite", "try", "compare"],
  data() {
    return {
      accords,
      preferences: {
        accords: [],
        notes: [],
        type: "all",
        season: "",
        occasion: "",
      },
      seasons,
      occasions,
      showResults: false,
      showAllAccords: false,
      showAllNotes: false,
      accordSearch: "",
      noteSearch: "",
      resultLimit: 6,
    };
  },
  computed: {
    accordOptions() {
      const search = normaliseText(this.accordSearch);
      let entries =
        search || this.showAllAccords
          ? this.accords
          : featured.accords
              .map((id) => this.accords.find((a) => a.id === id))
              .filter(Boolean);
      if (search)
        entries = entries.filter((a) =>
          normaliseText(a.label).includes(search),
        );
      return entries.map((a) => ({
        id: a.id,
        label: a.label,
        color: a.color,
        description:
          this.perfumes.filter((p) => p.accordIds.includes(a.id)).length +
          " " +
          "related fragrances",
      }));
    },
    noteOptions() {
      const search = normaliseText(this.noteSearch);
      let entries =
        search || this.showAllNotes
          ? this.notes
          : featured.notes
              .map((id) => this.notes.find((n) => n.id === id))
              .filter(Boolean);
      if (search)
        entries = entries.filter((n) => normaliseText(n.name).includes(search));
      return entries.map((n) => ({
        id: n.id,
        label: n.name,
        description:
          this.perfumes.filter((p) => allNotes(p).includes(n.id)).length +
          " " +
          "related fragrances",
      }));
    },
    selectedAccords() {
      return this.preferences.accords
        .map((id) => this.accords.find((a) => a.id === id))
        .filter(Boolean);
    },
    selectedNotes() {
      return this.preferences.notes
        .map((id) => this.notes.find((n) => n.id === id))
        .filter(Boolean);
    },
    canSubmit() {
      return (
        this.preferences.accords.length + this.preferences.notes.length > 0
      );
    },
    results() {
      return recommendPerfumes(
        this.perfumes,
        this.preferences,
        this.resultLimit,
      );
    },
  },
  methods: {
    reset() {
      this.preferences = {
        accords: [],
        notes: [],
        type: "all",
        season: "",
        occasion: "",
      };
      this.accordSearch = "";
      this.noteSearch = "";
      this.showResults = false;
    },
    removeAccord(id) {
      this.preferences.accords = this.preferences.accords.filter(
        (value) => value !== id,
      );
    },
    removeNote(id) {
      this.preferences.notes = this.preferences.notes.filter(
        (value) => value !== id,
      );
    },
    accordName(id) {
      return this.accords.find((a) => a.id === id).label;
    },
    noteName(id) {
      return this.notes.find((n) => n.id === id).name;
    },
    submit() {
      if (!this.canSubmit) return;
      this.showResults = true;
      this.$nextTick(() =>
        this.$refs.results.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      );
    },
  },
};
</script>

<template>
  <section class="page-intro">
    <p class="section-kicker">LET'S GET ACQUAINTED</p>
    <h1 class="hero-title">Your next<br /><em>great love.</em></h1>
    <p class="hero-description">
      Choose several accords, several notes, or both. Your selection can evolve
      as you discover new fragrances.
    </p>
  </section>
  <form class="quiz-panel expanded-quiz" @submit.prevent="submit">
    <div class="quiz-choice-section">
      <label class="search-field quiz-search"
        ><input
          v-model="accordSearch"
          type="search"
          placeholder="Search for an accord…"
          aria-label="Search for an accord…"
      /></label>
      <QuizQuestion
        v-model="preferences.accords"
        title="The accords that draw you in"
        :options="accordOptions"
        multiple
      />
      <button
        class="text-button quiz-expand"
        type="button"
        @click="showAllAccords = !showAllAccords"
      >
        {{ showAllAccords ? "Back to the 20 essentials" : "Show all accords" }}
        · {{ showAllAccords ? 20 : accords.length }}
      </button>
    </div>
    <div class="quiz-choice-section">
      <label class="search-field quiz-search"
        ><input
          v-model="noteSearch"
          type="search"
          placeholder="Search for a note…"
          aria-label="Search for a note…"
      /></label>
      <QuizQuestion
        v-model="preferences.notes"
        title="The notes you love"
        :options="noteOptions"
        multiple
      />
      <button
        class="text-button quiz-expand"
        type="button"
        @click="showAllNotes = !showAllNotes"
      >
        {{ showAllNotes ? "Back to the 20 essentials" : "Show all notes" }}
        · {{ showAllNotes ? 20 : notes.length }}
      </button>
    </div>
    <QuizQuestion
      v-model="preferences.type"
      title="Which world would you like to explore?"
      :options="[
        { id: 'all', label: 'I\'m curious about everything' },
        { id: 'niche', label: 'Niche houses' },
        { id: 'designer', label: 'Designer fragrances' },
      ]"
    />
    <section v-if="canSubmit" class="quiz-selection-summary">
      <strong>Your preferences</strong>
      <p>
        {{ preferences.accords.length }} selected accords ·
        {{ preferences.notes.length }} selected notes
      </p>
      <div class="filter-chips">
        <button
          v-for="accord in selectedAccords"
          :key="accord.id"
          type="button"
          class="chip"
          :aria-label="'Remove this accord' + ' ' + accord.label"
          @click="removeAccord(accord.id)"
        >
          {{ accord.label }} ×</button
        ><button
          v-for="note in selectedNotes"
          :key="note.id"
          type="button"
          class="chip"
          :aria-label="'Remove this note' + ' ' + note.name"
          @click="removeNote(note.id)"
        >
          {{ note.name }} ×
        </button>
      </div>
    </section>
    <div class="usage-selectors">
      <label
        v-for="group in [
          { field: 'season', label: 'Season', options: seasons },
          { field: 'occasion', label: 'Occasion', options: occasions },
        ]"
        :key="group.field"
        >{{ group.label
        }}<select v-model="preferences[group.field]" class="filter-select">
          <option value="">Any option</option>
          <option
            v-for="option in group.options"
            :key="option.id"
            :value="option.id"
          >
            {{ option.label }}
          </option>
        </select></label
      >
    </div>
    <p class="collection-notice">
      Editorial suggestions based on accords. Office advice requires a
      documented sillage level.
    </p>
    <div class="quiz-actions">
      <label class="quiz-limit"
        >Number of suggestions<select
          v-model="resultLimit"
          class="filter-select"
          aria-label="Number of suggestions"
        >
          <option :value="3">3</option>
          <option :value="6">6</option>
          <option :value="12">12</option>
        </select></label
      ><button class="text-button" type="button" @click="reset">
        Clear my choices</button
      ><button class="button primary" type="submit" :disabled="!canSubmit">
        Discover my selection
      </button>
    </div>
    <p class="collection-notice">
      Suggestions may match only some of your choices. Each result shows its
      exact matches.
    </p>
  </form>
  <section v-if="showResults" ref="results" class="quiz-results">
    <div class="section-heading">
      <div>
        <p class="section-kicker">MEET YOUR MATCHES</p>
        <h2 class="section-title">Some discoveries for you</h2>
      </div>
    </div>
    <div class="perfume-grid">
      <div
        v-for="result in results"
        :key="result.perfume.id"
        class="quiz-result"
      >
        <p class="match-label">
          {{ result.matchedCount }} matching preferences out of
          {{ result.requestedCount }}
        </p>
        <PerfumeCard
          :perfume="result.perfume"
          :favorite="collection.favorites.includes(result.perfume.id)"
          :to-try="collection.toTry.includes(result.perfume.id)"
          :compared="compareIds.includes(result.perfume.id)"
          @open="$emit('open', $event)"
          @favorite="$emit('favorite', $event)"
          @try="$emit('try', $event)"
          @compare="$emit('compare', $event)"
        />
        <div class="match-explanation">
          <p v-if="result.matchedAccords.length">
            <strong>Matching accords</strong
            >{{ result.matchedAccords.map(accordName).join(" · ") }}
          </p>
          <p v-if="result.matchedNotes.length">
            <strong>Matching notes</strong
            >{{ result.matchedNotes.map(noteName).join(" · ") }}
          </p>
        </div>
      </div>
    </div>
    <p v-if="!results.length" class="empty-state">
      No documented matches for these choices. Try another note or fragrance
      category.
    </p>
  </section>
</template>
