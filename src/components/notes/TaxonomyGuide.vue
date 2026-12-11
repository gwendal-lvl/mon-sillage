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
        this.$accordLabel(accord)
          .toLowerCase()
          .includes(this.search.toLowerCase()),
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
    <p class="section-kicker">{{ $t("Accords & familles") }}</p>
    <h1 class="hero-title">{{ $t("Les accords à explorer") }}</h1>
    <p class="hero-description">
      {{
        $t(
          "Une famille décrit un univers olfactif. Un accord décrit une facette. Une note nomme une senteur : ces trois niveaux ne sont pas interchangeables.",
        )
      }}
    </p>
  </section>
  <section>
    <h2 class="section-title">{{ $t("Les familles olfactives") }}</h2>
    <p class="collection-notice">
      {{
        $t(
          "Familles et sous-familles recensées sur Fragrantica. Les filtres du catalogue utilisent les classifications éditoriales de ses fiches.",
        )
      }}
    </p>
    <div class="family-guide-grid">
      <article
        v-for="family in roots"
        :key="family.id"
        class="family-guide-card"
      >
        <h3>{{ $accordLabel(family) }}</h3>
        <ul>
          <li v-for="child in children(family.id)" :key="child.id">
            {{ $accordLabel(child) }}
          </li>
        </ul>
        <a :href="family.sourceUrl" target="_blank" rel="noopener noreferrer">{{
          $t("Voir la source")
        }}</a>
      </article>
    </div>
  </section>
  <section class="accord-guide">
    <h2 class="section-title">
      {{ $t("Accords et facettes") }} · {{ accords.length }}
    </h2>
    <p class="collection-notice">
      {{
        $t(
          "Inventaire large d’accords, complété à partir de sources communautaires. Certaines pages officielles sont inaccessibles ; une exhaustivité universelle ne peut pas être garantie.",
        )
      }}
    </p>
    <input
      v-model="search"
      class="filter-search"
      type="search"
      :placeholder="$t('Rechercher un accord…')"
      :aria-label="$t('Rechercher un accord…')"
    />
    <div class="accord-guide-grid">
      <article
        v-for="accord in visibleAccords"
        :key="accord.id"
        class="accord-guide-card"
        :style="{ borderTopColor: accord.color }"
      >
        <button @click="$emit('select', accord.id)">
          <strong>{{ $accordLabel(accord) }}</strong
          ><span
            >{{ count(accord.id) }} {{ $t("parfums associés") }}</span
          ></button
        ><a
          :href="accord.sourceUrl"
          target="_blank"
          rel="noopener noreferrer"
          >{{ $t("Voir la source") }}</a
        >
      </article>
    </div>
    <p v-if="!visibleAccords.length">
      {{ $t("Aucun accord ne correspond à cette recherche.") }}
    </p>
  </section>
</template>
