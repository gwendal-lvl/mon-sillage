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
      return note ? this.$noteLabel(note) : id.replaceAll("-", " ");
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
        :alt="$t('Flacon de') + ' ' + perfume.name"
        @error="imageFailed = true"
      /><AppIcon v-else name="bottle" />
    </div>
    <div class="detail-content">
      <p class="eyebrow">
        {{ perfume.brand }} ·
        {{ $t(perfume.type === "niche" ? "Maison de niche" : "Designer") }}
      </p>
      <h2 id="perfume-dialog-title" class="section-title">
        {{ perfume.name }}
      </h2>
      <p class="perfume-concentration">{{ $t(perfume.concentration) }}</p>
      <dl
        v-if="perfume.info?.perfumer || perfume.info?.year"
        class="fragrance-info"
      >
        <div v-if="perfume.info.perfumer">
          <dt>{{ $t("Parfumeur") }}</dt>
          <dd>
            {{ perfume.info.perfumer }}
            <a
              :href="perfume.info.perfumerSourceUrl || perfume.info.sourceUrl"
              target="_blank"
              rel="noopener noreferrer"
              >{{ $t("Source des informations") }}</a
            >
          </dd>
        </div>
        <div v-if="perfume.info.year">
          <dt>{{ $t("Année de sortie") }}</dt>
          <dd>
            {{ perfume.info.year }}
            <a
              :href="perfume.info.sourceUrl"
              target="_blank"
              rel="noopener noreferrer"
              >{{ $t("Source des informations") }}</a
            >
          </dd>
        </div>
      </dl>
      <div class="accord-list">
        <span
          v-for="accord in perfume.accords"
          :key="accord"
          class="accord-tag"
          >{{ $t(accord) }}</span
        >
      </div>
      <p>{{ $perfumeDescription(perfume) }}</p>
      <AccordProfile
        :ids="perfume.accordIds"
        @select="$emit('accord', $event)"
      />
      <PerfumeMetrics :metrics="perfume.metrics" />
      <UsageProfile :perfume="perfume" />
      <p class="collection-notice">
        {{
          $t(
            "Les prix sont des relevés datés, selon le volume indiqué. La tenue et la diffusion sont des ressentis, pas des mesures de laboratoire.",
          )
        }}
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
          {{ $t("Notes non dévoilées par la maison.") }}
          {{
            $t(
              "Aucune pyramide n’est reconstituée lorsque la maison garde ses notes confidentielles.",
            )
          }}
        </p>
        <section
          v-for="level in perfume.noteStructure === 'undisclosed'
            ? []
            : perfume.noteStructure === 'key'
              ? [{ key: 'keyNotes', label: 'Notes clés' }]
              : [
                  { key: 'topNotes', label: 'Notes de tête' },
                  { key: 'heartNotes', label: 'Notes de cœur' },
                  { key: 'baseNotes', label: 'Notes de fond' },
                ]"
          :key="level.key"
          class="pyramid-section"
        >
          <h3>{{ $t(level.label) }}</h3>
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
          {{
            $t(
              "Sélection de notes clés. Consultez la source pour le détail de la composition.",
            )
          }}
        </p>
      </div>
      <div class="detail-actions">
        <button
          class="button"
          :class="favorite ? 'primary' : 'secondary'"
          @click="$emit('favorite', perfume.id)"
        >
          <AppIcon name="heart" />{{
            $t(favorite ? "Dans mes favoris" : "Favori")
          }}</button
        ><button class="button secondary" @click="$emit('try', perfume.id)">
          {{ $t(toTry ? "Retirer de ma liste" : "À tester") }}</button
        ><button class="button secondary" @click="$emit('owned', perfume.id)">
          {{ $t(owned ? "Je possède ce parfum ✓" : "Je possède") }}</button
        ><button class="text-button" @click="$emit('compare', perfume.id)">
          {{ $t("Ajouter au comparateur") }}
        </button>
      </div>
      <a
        class="source-link"
        :href="perfume.sourceUrl"
        target="_blank"
        rel="noopener noreferrer"
        >{{ $t("Consulter la fiche source") }}</a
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
