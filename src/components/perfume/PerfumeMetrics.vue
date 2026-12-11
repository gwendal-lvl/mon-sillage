<script>
export default {
  props: { metrics: Object, compact: Boolean },
  methods: {
    money(value) {
      return new Intl.NumberFormat(document.documentElement.lang, {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 2,
      }).format(value);
    },
    longevity(value) {
      return this.$t(
        [
          "Non renseignée",
          "Très courte",
          "Courte",
          "Moyenne",
          "Longue",
          "Très longue",
        ][value || 0],
      );
    },
    projection(value) {
      return this.$t(
        ["Non renseignée", "Intime", "Modérée", "Forte", "Très forte"][
          value || 0
        ],
      );
    },
    origin(item) {
      return (
        (item?.sourceProvider ? item.sourceProvider + " · " : "") +
        this.$t(
          item?.kind === "personal"
            ? "Votre observation"
            : item?.kind === "community"
              ? "Votes communautaires"
              : "Source externe",
        )
      );
    },
  },
};
</script>
<template>
  <div
    v-if="metrics"
    class="perfume-metrics"
    :class="{ 'metrics-compact': compact }"
  >
    <div class="metric-item">
      <span>{{ $t("Prix repéré") }}</span><strong>{{
        metrics.price
          ? money(metrics.price.amount) + " · " + metrics.price.volumeMl + " ml"
          : $t("Non renseigné")
      }}</strong
      ><small v-if="metrics.price">{{ money(metrics.price100) }} / 100 ml</small
      ><small v-if="metrics.price?.inStock === false">{{
        $t("Indisponible lors du relevé")
      }}</small
      ><small v-if="metrics.price && !compact"
        >{{ origin(metrics.price) }} · {{ metrics.price.checkedAt
        }}<a
          v-if="metrics.price.sourceUrl"
          :href="metrics.price.sourceUrl"
          target="_blank"
          rel="noopener noreferrer"
          >{{ $t("Voir la source") }}</a
        ></small
      >
    </div>
    <template v-if="!compact"
      ><div class="metric-item">
        <span>{{ $t("Tenue") }}</span><strong>{{
          metrics.longevity?.sourceScale
            ? metrics.longevity.sourceValue +
              " / " +
              metrics.longevity.sourceScale
            : longevity(metrics.longevity?.value)
        }}</strong
        ><small v-if="metrics.longevity"
          ><span v-if="metrics.longevity.sourceRatingCount"
            >{{ metrics.longevity.sourceRatingCount }}
            {{ $t("votes") }} · </span
          >{{ origin(metrics.longevity) }} · {{ metrics.longevity.checkedAt
          }}<a
            v-if="metrics.longevity.sourceUrl"
            :href="metrics.longevity.sourceUrl"
            target="_blank"
            rel="noopener noreferrer"
            >{{ $t("Voir la source") }}</a
          ></small
        >
      </div>
      <div class="metric-item">
        <span>{{
          $t(
            metrics.projection?.kind === "community"
              ? "Sillage communautaire"
              : "Projection / sillage",
          )
        }}</span><strong>{{
          metrics.projection?.sourceScale
            ? metrics.projection.sourceValue +
              " / " +
              metrics.projection.sourceScale
            : projection(metrics.projection?.value)
        }}</strong
        ><small v-if="metrics.projection"
          ><span v-if="metrics.projection.sourceRatingCount"
            >{{ metrics.projection.sourceRatingCount }}
            {{ $t("votes") }} · </span
          >{{ origin(metrics.projection) }} · {{ metrics.projection.checkedAt
          }}<a
            v-if="metrics.projection.sourceUrl"
            :href="metrics.projection.sourceUrl"
            target="_blank"
            rel="noopener noreferrer"
            >{{ $t("Voir la source") }}</a
          ></small
        >
      </div></template
    >
    <p
      v-if="!compact && metrics.projection?.kind === 'community'"
      class="collection-notice"
    >
      {{
        $t(
          "Les scores communautaires restent sur leur échelle d’origine ; aucune durée en heures n’est estimée.",
        )
      }}
      {{
        $t(
          "Le sillage communautaire décrit la trace perçue ; il ne mesure pas précisément la projection autour de la peau.",
        )
      }}
    </p>
  </div>
</template>
