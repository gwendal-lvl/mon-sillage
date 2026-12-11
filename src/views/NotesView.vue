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
        note.name.toLowerCase().includes(this.search.toLowerCase()),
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
      Fragrance notes</button
    ><button
      class="tab-button"
      :class="{ active: guide === 'accords' }"
      @click="guide = 'accords'"
    >
      Accords &amp; families
    </button>
  </div>
  <TaxonomyGuide
    v-if="guide === 'accords'"
    :perfumes="perfumes"
    @select="$emit('accord', $event)"
  />
  <template v-else>
    <section class="page-intro">
      <p class="section-kicker">THE WORDS BEHIND THE FEELINGS</p>
      <h1 class="hero-title">
        With every note,<br />a new
        <em>world.</em>
      </h1>
      <p class="hero-description">
        Learn to recognise the scents that draw you in, then follow them through
        the catalogue.
      </p>
    </section>
    <div class="notes-explainer">
      <p><strong>Top notes</strong><br />The first impression.</p>
      <p><strong>Heart notes</strong><br />The character that unfolds.</p>
      <p><strong>Base notes</strong><br />The trail that stays with you.</p>
    </div>
    <label class="search-field notes-search"
      ><AppIcon name="search" /><input
        v-model="search"
        type="search"
        placeholder="Search for a note…"
        aria-label="Search for a fragrance note"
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
      No notes match your search.
    </p>
  </template>
</template>
