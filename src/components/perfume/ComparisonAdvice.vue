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
          title: "Sillage à compléter",
          text: "Pour le bureau, il faut connaître la diffusion des deux parfums avant de conseiller le plus discret.",
        };
      if (Math.abs(left - right) < 2 || Math.max(left, right) < 2)
        return {
          title: "Pas de préférence nette",
          text: "Les facettes renseignées ne permettent pas de départager clairement ces parfums pour cet usage.",
        };
      const explanations = {
        summer:
          "Le contraste entre fraîcheur et chaleur de ses accords l’oriente davantage vers les jours chauds.",
        winter:
          "Ses facettes chaleureuses ressortent davantage face à l’autre composition : notre piste pour les jours froids.",
        spring:
          "Ses facettes fraîches et florales orientent ce conseil pour les journées douces.",
        autumn:
          "Ses facettes florales et chaleureuses orientent ce conseil pour les journées fraîches.",
        daily:
          "Son équilibre de facettes fraîches et florales oriente ce choix pour le quotidien.",
        office:
          "Le sillage renseigné est plus compatible avec un espace partagé. Ajustez le nombre de pulvérisations.",
        evening:
          "Son profil plus enveloppant oriente ce choix pour une sortie en soirée.",
        date: "Son profil floral et chaleureux oriente ce choix pour un rendez-vous, selon vos goûts.",
      };
      return {
        name: left > right ? a.name : b.name,
        title: "Notre piste pour cet usage",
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
          title: "Le coût pour 100 ml",
          name:
            delta < 0.01
              ? ""
              : a.metrics.price100 < b.metrics.price100
                ? a.name
                : b.name,
          text:
            delta < 0.01
              ? this.$t("Même prix pour 100 ml.")
              : this.$t("{amount} de moins pour 100 ml.", {
                  amount: this.money(delta),
                }),
        });
      } else
        rows.push({
          title: "Le coût pour 100 ml",
          text: this.$t(
            "Il manque un prix et son volume pour comparer les coûts.",
          ),
        });
      for (const [field, title] of [
        ["longevity", "La tenue renseignée"],
        ["projection", "Le sillage renseigné"],
      ]) {
        const x = a.metrics[field],
          y = b.metrics[field];
        if (!x || !y)
          rows.push({
            title,
            text: this.$t("Données insuffisantes pour les deux parfums."),
          });
        else {
          // Des valeurs personnelles et communautaires ne forment pas le même
          // panel. On affiche les deux fiches sans en tirer un vainqueur.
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
            text: this.$t(
              !comparable
                ? "Sources différentes : consultez les valeurs et leurs origines ci-dessous."
                : first === second
                  ? "Même niveau dans les données renseignées."
                  : "Niveau plus élevé dans les données renseignées ; le ressenti varie selon la peau et le dosage.",
            ),
          });
        }
      }
      return rows;
    },
  },
  methods: {
    money(value) {
      return new Intl.NumberFormat(document.documentElement.lang, {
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
          .map((id) => this.$accordLabel(accords.find((a) => a.id === id)))
          .join(" · ") || this.$t("Facettes insuffisamment renseignées")
      );
    },
  },
};
</script>
<template>
  <section v-if="advice" class="comparison-advice">
    <div class="comparison-advice-heading">
      <div>
        <p class="section-kicker">{{ $t("POUR VOUS AIDER À CHOISIR") }}</p>
        <h2 class="section-title">{{ $t("Lequel pour quel usage ?") }}</h2>
      </div>
      <label
        >{{ $t("Je cherche un parfum pour…")
        }}<select
          v-model="context"
          class="filter-select"
          :aria-label="$t('Usage à comparer')"
        >
          <option v-for="option in options" :key="option.id" :value="option.id">
            {{ $t(option.label) }}
          </option>
        </select></label
      >
    </div>
    <div class="advice-lead">
      <p class="eyebrow">{{ $t(advice.title) }}</p>
      <h3 v-if="advice.name">{{ advice.name }}</h3>
      <p>{{ $t(advice.text) }}</p>
      <p v-for="perfume in selected" :key="perfume.id" class="advice-facets">
        <strong>{{ perfume.name }}</strong> — {{ facets(perfume) }}
      </p>
      <small>{{
        $t(
          "Le conseil de saison est éditorial, pas un vote communautaire ni une mesure de performance.",
        )
      }}</small>
    </div>
    <div class="advice-grid">
      <article v-for="row in comparisons" :key="row.title">
        <h3>{{ $t(row.title) }}</h3>
        <strong v-if="row.name">{{ row.name }}</strong>
        <p>{{ row.text }}</p>
      </article>
    </div>
  </section>
</template>
