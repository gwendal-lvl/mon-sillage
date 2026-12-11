<script>
import { seasons, occasions } from "../../utils/discovery.js";
import accords from "../../data/accords.json";
export default {
  props: { selected: Array },
  data() {
    return { context: "summer", options: [...seasons, ...occasions] };
  },
  computed: {
    advice() {
      const [a, b] = this.selected;
      if (!a || !b) return null;
      const left = a.usage.scores[this.context],
        right = b.usage.scores[this.context];
      if (left === null || right === null)
        return {
          title: "Sillage information needed",
          text: "For office advice, both fragrances need documented sillage levels before recommending the more discreet option.",
        };
      if (Math.abs(left - right) < 2 || Math.max(left, right) < 2)
        return {
          title: "No clear preference",
          text: "The documented facets do not clearly favour either fragrance for this use.",
        };
      const explanations = {
        summer:
          "The balance of fresh and warm accords makes this our suggestion for hot days.",
        winter:
          "Its warm facets stand out more than in the other composition: our suggestion for cold days.",
        spring:
          "Its fresh and floral facets guide this suggestion for mild days.",
        autumn:
          "Its floral and warm facets guide this suggestion for cooler days.",
        daily:
          "Its balance of fresh and floral facets guides this everyday suggestion.",
        office:
          "The documented sillage is more compatible with a shared space. Adjust the number of sprays.",
        evening:
          "Its more enveloping profile guides this suggestion for an evening out.",
        date: "Its floral and warm profile guides this date-night suggestion, depending on your taste.",
      };
      return {
        name: left > right ? a.name : b.name,
        title: "Our suggestion for this use",
        text: explanations[this.context],
      };
    },
    comparisons() {
      if (!this.selected.every(Boolean)) return [];
      const [a, b] = this.selected;
      const rows = [];
      if (a.metrics.price100 !== null && b.metrics.price100 !== null) {
        const delta = Math.abs(a.metrics.price100 - b.metrics.price100);
        rows.push({
          title: "Cost per 100 ml",
          name:
            delta < 0.01
              ? ""
              : a.metrics.price100 < b.metrics.price100
                ? a.name
                : b.name,
          text:
            delta < 0.01
              ? "Same price per 100 ml."
              : this.$format("{amount} less per 100 ml.", {
                  amount: this.money(delta),
                }),
        });
      } else
        rows.push({
          title: "Cost per 100 ml",
          text: "A price and its bottle size are missing, so costs cannot be compared.",
        });
      for (const [field, title] of [
        ["longevity", "Documented longevity"],
        ["projection", "Documented sillage"],
      ]) {
        const x = a.metrics[field],
          y = b.metrics[field];
        if (!x || !y)
          rows.push({
            title,
            text: "There is not enough data for both fragrances.",
          });
        else {
          // Personal observations and community scores are different samples.
          // Show both without declaring a winner.
          const comparable =
            x.kind === y.kind &&
            x.method === y.method &&
            (x.kind === "personal" ||
              new URL(x.sourceUrl).hostname === new URL(y.sourceUrl).hostname);
          const first =
            x.sourceScale === y.sourceScale && x.sourceScale
              ? x.sourceValue
              : x.value;
          const second =
            x.sourceScale === y.sourceScale && x.sourceScale
              ? y.sourceValue
              : y.value;
          rows.push({
            title,
            name:
              comparable && first !== second
                ? first > second
                  ? a.name
                  : b.name
                : "",
            text: !comparable
              ? "Different sources: see the values and their origins below."
              : first === second
                ? "Same level in the available data."
                : "Higher level in the available data; perception varies with skin and application.",
          });
        }
      }
      return rows;
    },
  },
  methods: {
    money(value) {
      return new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 2,
      }).format(value);
    },
    facets(perfume) {
      return (
        [
          ...new Set([
            ...perfume.usage.fresh,
            ...perfume.usage.warm,
            ...perfume.usage.floral,
          ]),
        ]
          .slice(0, 8)
          .map((id) => accords.find((a) => a.id === id).label)
          .join(" · ") || "Insufficient documented facets"
      );
    },
  },
};
</script>
<template>
  <section v-if="advice" class="comparison-advice">
    <div class="comparison-advice-heading">
      <div>
        <p class="section-kicker">TO HELP YOU CHOOSE</p>
        <h2 class="section-title">Which fragrance for which occasion?</h2>
      </div>
      <label
        >I want a fragrance for…<select
          v-model="context"
          class="filter-select"
          aria-label="Compare for this use"
        >
          <option v-for="option in options" :key="option.id" :value="option.id">
            {{ option.label }}
          </option>
        </select></label
      >
    </div>
    <div class="advice-lead">
      <p class="eyebrow">{{ advice.title }}</p>
      <h3 v-if="advice.name">{{ advice.name }}</h3>
      <p>{{ advice.text }}</p>
      <p v-for="perfume in selected" :key="perfume.id" class="advice-facets">
        <strong>{{ perfume.name }}</strong> — {{ facets(perfume) }}
      </p>
      <small
        >Seasonal advice is editorial, not a community vote or a performance
        measurement.</small
      >
    </div>
    <div class="advice-grid">
      <article v-for="row in comparisons" :key="row.title">
        <h3>{{ row.title }}</h3>
        <strong v-if="row.name">{{ row.name }}</strong>
        <p>{{ row.text }}</p>
      </article>
    </div>
  </section>
</template>
