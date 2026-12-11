<script>
import TaxonomyGuide from "../components/notes/TaxonomyGuide.vue";
import NoteCard from "../components/notes/NoteCard.vue";
import AppIcon from "../components/AppIcon.vue";
export default {
  components: { NoteCard, AppIcon, TaxonomyGuide },
  props: { notes: Array, perfumes: Array },
  emits: ["select", "accord"],
  data() {
    return { search: "", guide: "notes" };
  },
  computed: {
    visibleNotes() {
      return this.notes.filter((note) =>
        [note.name, note.nameEn || "", this.$noteLabel(note)].some((name) =>
          name.toLocaleLowerCase().includes(this.search.toLocaleLowerCase()),
        ),
      );
    },
  },
  methods: {
    count(id) {
      return this.perfumes.filter((p) =>
        [
          ...p.topNotes,
          ...p.heartNotes,
          ...p.baseNotes,
          ...(p.keyNotes || []),
        ].includes(id),
      ).length;
    },
  },
};
</script>

<template>
  <div class="collection-tabs guide-tabs">
    <button
      class="tab-button"
      :class="{ active: guide === 'notes' }"
      @click="guide = 'notes'"
    >
      {{ $t("Les notes") }}</button><button
      class="tab-button"
      :class="{ active: guide === 'accords' }"
      @click="guide = 'accords'"
    >
      {{ $t("Accords & familles") }}
    </button>
  </div>
  <TaxonomyGuide
    v-if="guide === 'accords'"
    :perfumes="perfumes"
    @select="$emit('accord', $event)"
  />
  <template v-else>
    <section class="page-intro">
      <p class="section-kicker">{{ $t("LES MOTS DERRIÈRE LES ÉMOTIONS") }}</p>
      <h1 class="hero-title">
        {{ $t("À chaque note,") }}<br />{{ $t("un") }}
        <em>{{ $t("univers.") }}</em>
      </h1>
      <p class="hero-description">
        {{
          $t(
            "Apprenez à reconnaître les senteurs qui vous attirent, puis suivez-les à travers le catalogue.",
          )
        }}
      </p>
    </section>
    <div class="notes-explainer">
      <p>
        <strong>{{ $t("La tête") }}</strong><br />{{
          $t("La première impression.")
        }}
      </p>
      <p>
        <strong>{{ $t("Le cœur") }}</strong><br />{{
          $t("Le caractère qui se révèle.")
        }}
      </p>
      <p>
        <strong>{{ $t("Le fond") }}</strong><br />{{
          $t("La trace qui vous accompagne.")
        }}
      </p>
    </div>
    <label class="search-field notes-search"
      ><AppIcon name="search" /><input
        v-model="search"
        type="search"
        :placeholder="$t('Rechercher une note…')"
        :aria-label="$t('Rechercher une note olfactive')"
    /></label>
    <div class="notes-grid">
      <NoteCard
        v-for="note in visibleNotes"
        :key="note.id"
        :note="note"
        :count="count(note.id)"
        @select="$emit('select', $event)"
      />
    </div>
    <p v-if="!visibleNotes.length" class="empty-state">
      {{ $t("Aucune note ne correspond à cette recherche.") }}
    </p>
  </template>
</template>
