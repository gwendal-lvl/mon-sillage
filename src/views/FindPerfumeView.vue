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
          normaliseText(a.label + " " + a.labelEn).includes(search),
        );
      return entries.map((a) => ({
        id: a.id,
        label: this.$accordLabel(a),
        color: a.color,
        description:
          this.perfumes.filter((p) => p.accordIds.includes(a.id)).length +
          " " +
          this.$t("parfums associés"),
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
        entries = entries.filter((n) =>
          normaliseText(n.name + " " + n.nameEn).includes(search),
        );
      return entries.map((n) => ({
        id: n.id,
        label: this.$noteLabel(n),
        description:
          this.perfumes.filter((p) => allNotes(p).includes(n.id)).length +
          " " +
          this.$t("parfums associés"),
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
      return this.$accordLabel(this.accords.find((a) => a.id === id));
    },
    noteName(id) {
      return this.$noteLabel(this.notes.find((n) => n.id === id));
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
    <p class="section-kicker">{{ $t("FAISONS CONNAISSANCE") }}</p>
    <h1 class="hero-title">
      {{ $t("Votre prochain") }}<br /><em>{{ $t("coup de cœur.") }}</em>
    </h1>
    <p class="hero-description">
      {{
        $t(
          "Choisissez plusieurs accords, plusieurs notes, ou les deux. Votre sélection peut évoluer au fil de vos découvertes.",
        )
      }}
    </p>
  </section>
  <form class="quiz-panel expanded-quiz" @submit.prevent="submit">
    <div class="quiz-choice-section">
      <label class="search-field quiz-search"
        ><input
          v-model="accordSearch"
          type="search"
          :placeholder="$t('Rechercher un accord…')"
          :aria-label="$t('Rechercher un accord…')"
      /></label>
      <QuizQuestion
        v-model="preferences.accords"
        :title="$t('Les accords qui vous attirent')"
        :options="accordOptions"
        multiple
      />
      <button
        class="text-button quiz-expand"
        type="button"
        @click="showAllAccords = !showAllAccords"
      >
        {{
          $t(
            showAllAccords
              ? "Revenir aux 20 essentiels"
              : "Voir tous les accords",
          )
        }}
        · {{ showAllAccords ? 20 : accords.length }}
      </button>
    </div>
    <div class="quiz-choice-section">
      <label class="search-field quiz-search"
        ><input
          v-model="noteSearch"
          type="search"
          :placeholder="$t('Rechercher une note…')"
          :aria-label="$t('Rechercher une note…')"
      /></label>
      <QuizQuestion
        v-model="preferences.notes"
        :title="$t('Les notes que vous aimez')"
        :options="noteOptions"
        multiple
      />
      <button
        class="text-button quiz-expand"
        type="button"
        @click="showAllNotes = !showAllNotes"
      >
        {{
          $t(
            showAllNotes
              ? "Revenir aux 20 essentiels"
              : "Voir toutes les notes",
          )
        }}
        · {{ showAllNotes ? 20 : notes.length }}
      </button>
    </div>
    <QuizQuestion
      v-model="preferences.type"
      :title="$t('Quel univers voulez-vous explorer ?')"
      :options="[
        { id: 'all', label: 'Je suis curieux de tout' },
        { id: 'niche', label: 'Les maisons de niche' },
        { id: 'designer', label: 'Les parfums designer' },
      ]"
    />
    <section v-if="canSubmit" class="quiz-selection-summary">
      <strong>{{ $t("Vos préférences") }}</strong>
      <p>
        {{ preferences.accords.length }} {{ $t("accords sélectionnés") }} ·
        {{ preferences.notes.length }} {{ $t("notes sélectionnées") }}
      </p>
      <div class="filter-chips">
        <button
          v-for="accord in selectedAccords"
          :key="accord.id"
          type="button"
          class="chip"
          :aria-label="$t('Retirer cet accord') + ' ' + $accordLabel(accord)"
          @click="removeAccord(accord.id)"
        >
          {{ $accordLabel(accord) }} ×</button
        ><button
          v-for="note in selectedNotes"
          :key="note.id"
          type="button"
          class="chip"
          :aria-label="$t('Retirer cette note') + ' ' + $noteLabel(note)"
          @click="removeNote(note.id)"
        >
          {{ $noteLabel(note) }} ×
        </button>
      </div>
    </section>
    <div class="usage-selectors">
      <label
        v-for="group in [
          { field: 'season', label: 'Saison', options: seasons },
          { field: 'occasion', label: 'Occasion', options: occasions },
        ]"
        :key="group.field"
        >{{ $t(group.label)
        }}<select v-model="preferences[group.field]" class="filter-select">
          <option value="">{{ $t("Toutes les possibilités") }}</option>
          <option
            v-for="option in group.options"
            :key="option.id"
            :value="option.id"
          >
            {{ $t(option.label) }}
          </option>
        </select></label
      >
    </div>
    <p class="collection-notice">
      {{
        $t(
          "Suggestions éditoriales selon les accords. Le conseil bureau nécessite un sillage renseigné.",
        )
      }}
    </p>
    <div class="quiz-actions">
      <label class="quiz-limit"
        >{{ $t("Nombre de suggestions")
        }}<select
          v-model="resultLimit"
          class="filter-select"
          :aria-label="$t('Nombre de suggestions')"
        >
          <option :value="3">3</option>
          <option :value="6">6</option>
          <option :value="12">12</option>
        </select></label
      ><button class="text-button" type="button" @click="reset">
        {{ $t("Effacer mes choix") }}</button
      ><button class="button primary" type="submit" :disabled="!canSubmit">
        {{ $t("Découvrir ma sélection") }}
      </button>
    </div>
    <p class="collection-notice">
      {{
        $t(
          "Les suggestions peuvent correspondre à une partie de vos choix. Les correspondances sont détaillées sur chaque résultat.",
        )
      }}
    </p>
  </form>
  <section v-if="showResults" ref="results" class="quiz-results">
    <div class="section-heading">
      <div>
        <p class="section-kicker">{{ $t("À RENCONTRER") }}</p>
        <h2 class="section-title">{{ $t("Des pistes pour vous") }}</h2>
      </div>
    </div>
    <div class="perfume-grid">
      <div
        v-for="result in results"
        :key="result.perfume.id"
        class="quiz-result"
      >
        <p class="match-label">
          {{ result.matchedCount }} {{ $t("préférences retrouvées sur") }}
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
            <strong>{{ $t("Accords retrouvés") }}</strong>{{
              result.matchedAccords.map(accordName).join(" · ")
            }}
          </p>
          <p v-if="result.matchedNotes.length">
            <strong>{{ $t("Notes retrouvées") }}</strong>{{
              result.matchedNotes.map(noteName).join(" · ")
            }}
          </p>
        </div>
      </div>
    </div>
    <p v-if="!results.length" class="empty-state">
      {{
        $t(
          "Aucune correspondance renseignée pour ces choix. Essayez une autre note ou un autre univers.",
        )
      }}
    </p>
  </section>
</template>
