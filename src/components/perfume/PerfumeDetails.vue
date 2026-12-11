<script>
import PerfumeMetrics from "./PerfumeMetrics.vue";
import AccordProfile from "./AccordProfile.vue";
import ObservationEditor from "./ObservationEditor.vue";
import AppIcon from "../AppIcon.vue";
import UsageProfile from "./UsageProfile.vue";
import SimilarPerfumes from "./SimilarPerfumes.vue";
export default {
  components: {
    AppIcon,
    PerfumeMetrics,
    AccordProfile,
    ObservationEditor,
    UsageProfile,
    SimilarPerfumes,
  },
  props: {
    perfume: Object,
    observation: Object,
    notes: Array,
    catalogue: Array,
    favorite: Boolean,
    toTry: Boolean,
    owned: Boolean,
  },
  emits: [
    "close",
    "favorite",
    "try",
    "owned",
    "note",
    "compare",
    "save-observation",
    "accord",
    "open",
  ],
  data() {
    return { imageFailed: false };
  },
  methods: {
    noteName(id) {
      const note = this.notes.find((entry) => entry.id === id);
      return note ? note.name : id.replaceAll("-", " ");
    },
  },
};
</script>

<template>
  <div class="detail-layout">
    <div class="detail-image">
      <img
        v-if="!imageFailed"
        :src="perfume.image"
        :alt="'Bottle of' + ' ' + perfume.name"
        @error="imageFailed = true"
      /><AppIcon v-else name="bottle" />
    </div>
    <div class="detail-content">
      <p class="eyebrow">
        {{ perfume.brand }} ·
        {{ perfume.type === "niche" ? "Niche house" : "Designer" }}
      </p>
      <h2 id="perfume-dialog-title" class="section-title">
        {{ perfume.name }}
      </h2>
      <p class="perfume-concentration">{{ perfume.concentration }}</p>
      <dl
        v-if="perfume.info?.perfumer || perfume.info?.year"
        class="fragrance-info"
      >
        <div v-if="perfume.info.perfumer">
          <dt>Perfumer</dt>
          <dd>
            {{ perfume.info.perfumer }}
            <a
              :href="perfume.info.perfumerSourceUrl || perfume.info.sourceUrl"
              target="_blank"
              rel="noopener noreferrer"
              >Information source</a
            >
          </dd>
        </div>
        <div v-if="perfume.info.year">
          <dt>Release year</dt>
          <dd>
            {{ perfume.info.year }}
            <a
              :href="perfume.info.sourceUrl"
              target="_blank"
              rel="noopener noreferrer"
              >Information source</a
            >
          </dd>
        </div>
      </dl>
      <div class="accord-list">
        <span
          v-for="accord in perfume.accords"
          :key="accord"
          class="accord-tag"
          >{{ accord }}</span
        >
      </div>
      <p>{{ perfume.description }}</p>
      <AccordProfile
        :ids="perfume.accordIds"
        @select="$emit('accord', $event)"
      />
      <PerfumeMetrics :metrics="perfume.metrics" />
      <UsageProfile :perfume="perfume" />
      <p class="collection-notice">
        Prices are dated observations for the stated volume. Longevity and
        diffusion reflect impressions, not laboratory measurements.
      </p>
      <ObservationEditor
        :observation="observation"
        @save="$emit('save-observation', $event)"
      />
      <div class="note-pyramid">
        <p
          v-if="perfume.noteStructure === 'undisclosed'"
          class="collection-notice"
        >
          The house has not disclosed the notes. No pyramid is reconstructed
          when the house keeps its notes confidential.
        </p>
        <section
          v-for="level in perfume.noteStructure === 'undisclosed'
            ? []
            : perfume.noteStructure === 'key'
              ? [{ key: 'keyNotes', label: 'Key notes' }]
              : [
                  { key: 'topNotes', label: 'Top notes' },
                  { key: 'heartNotes', label: 'Heart notes' },
                  { key: 'baseNotes', label: 'Base notes' },
                ]"
          :key="level.key"
          class="pyramid-section"
        >
          <h3>{{ level.label }}</h3>
          <div class="filter-chips">
            <button
              v-for="id in perfume[level.key]"
              :key="id"
              class="note-pill"
              @click="$emit('note', id)"
            >
              {{ noteName(id) }}
            </button>
          </div>
        </section>
        <p v-if="perfume.noteStructure === 'key'" class="collection-notice">
          Selected key notes. See the source for details of the composition.
        </p>
      </div>
      <div class="detail-actions">
        <button
          class="button"
          :class="favorite ? 'primary' : 'secondary'"
          @click="$emit('favorite', perfume.id)"
        >
          <AppIcon name="heart" />{{
            favorite ? "In my favourites" : "Favourite"
          }}</button
        ><button class="button secondary" @click="$emit('try', perfume.id)">
          {{ toTry ? "Remove from my list" : "To try" }}</button
        ><button class="button secondary" @click="$emit('owned', perfume.id)">
          {{ owned ? "I own this fragrance ✓" : "I own" }}</button
        ><button class="text-button" @click="$emit('compare', perfume.id)">
          Add to comparison
        </button>
      </div>
      <a
        class="source-link"
        :href="perfume.sourceUrl"
        target="_blank"
        rel="noopener noreferrer"
        >View the source page</a
      >
      <SimilarPerfumes
        :perfume="perfume"
        :catalogue="catalogue"
        :notes="notes"
        @open="$emit('open', $event)"
      />
    </div>
  </div>
</template>
