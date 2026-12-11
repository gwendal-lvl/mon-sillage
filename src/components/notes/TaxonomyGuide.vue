<script>
import accords from "../../data/accords.json";
import families from "../../data/families.json";
export default {
  props: { perfumes: Array },
  emits: ["select"],
  data() {
    return { accords, families, search: "" };
  },
  computed: {
    roots() {
      return this.families.filter((family) => !family.parentId);
    },
    visibleAccords() {
      return this.accords.filter((accord) =>
        accord.label.toLowerCase().includes(this.search.toLowerCase()),
      );
    },
  },
  methods: {
    children(id) {
      return this.families.filter((family) => family.parentId === id);
    },
    count(id) {
      return this.perfumes.filter((perfume) => perfume.accordIds?.includes(id))
        .length;
    },
  },
};
</script>
<template>
  <section class="page-intro">
    <p class="section-kicker">Accords &amp; families</p>
    <h1 class="hero-title">Accords to explore</h1>
    <p class="hero-description">
      A family describes a fragrance world. An accord describes a facet. A note
      names a scent: these three levels are not interchangeable.
    </p>
  </section>
  <section>
    <h2 class="section-title">Fragrance families</h2>
    <p class="collection-notice">
      Families and subfamilies listed on Fragrantica. Catalogue filters use the
      editorial classifications of its perfume profiles.
    </p>
    <div class="family-guide-grid">
      <article
        v-for="family in roots"
        :key="family.id"
        class="family-guide-card"
      >
        <h3>{{ family.label }}</h3>
        <ul>
          <li v-for="child in children(family.id)" :key="child.id">
            {{ child.label }}
          </li>
        </ul>
        <a :href="family.sourceUrl" target="_blank" rel="noopener noreferrer"
          >View source</a
        >
      </article>
    </div>
  </section>
  <section class="accord-guide">
    <h2 class="section-title">Accords and facets · {{ accords.length }}</h2>
    <p class="collection-notice">
      A broad inventory of accords, supplemented by community sources. Some
      official pages are inaccessible; universal completeness cannot be
      guaranteed.
    </p>
    <input
      v-model="search"
      class="filter-search"
      type="search"
      placeholder="Search for an accord…"
      aria-label="Search for an accord…"
    />
    <div class="accord-guide-grid">
      <article
        v-for="accord in visibleAccords"
        :key="accord.id"
        class="accord-guide-card"
        :style="{ borderTopColor: accord.color }"
      >
        <button @click="$emit('select', accord.id)">
          <strong>{{ accord.label }}</strong><span
            >{{ count(accord.id) }} related fragrances</span
          ></button
        ><a :href="accord.sourceUrl" target="_blank" rel="noopener noreferrer"
          >View source</a
        >
      </article>
    </div>
    <p v-if="!visibleAccords.length">No accords match your search.</p>
  </section>
</template>
