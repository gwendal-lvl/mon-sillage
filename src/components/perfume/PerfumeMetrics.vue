<script>
export default {
  props: { metrics: Object, compact: Boolean },
  methods: {
    money(value) {
      return new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 2,
      }).format(value);
    },
    longevity(value) {
      return [
        "Not available",
        "Very short",
        "Short",
        "Moderate",
        "Long",
        "Very long",
      ][value || 0];
    },
    projection(value) {
      return ["Not available", "Intimate", "Moderate", "Strong", "Very strong"][
        value || 0
      ];
    },
    origin(item) {
      return (
        (item?.sourceProvider ? item.sourceProvider + " · " : "") +
        (item?.kind === "personal"
          ? "Your observation"
          : item?.kind === "community"
            ? "Community votes"
            : "External source")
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
      <span>Observed price</span
      ><strong>{{
        metrics.price
          ? money(metrics.price.amount) + " · " + metrics.price.volumeMl + " ml"
          : "Not available"
      }}</strong
      ><small v-if="metrics.price">{{ money(metrics.price100) }} / 100 ml</small
      ><small v-if="metrics.price?.inStock === false"
        >Unavailable at the time of the check</small
      ><small v-if="metrics.price && !compact"
        >{{ origin(metrics.price) }} · {{ metrics.price.checkedAt
        }}<a
          v-if="metrics.price.sourceUrl"
          :href="metrics.price.sourceUrl"
          target="_blank"
          rel="noopener noreferrer"
          >View source</a
        ></small
      >
    </div>
    <template v-if="!compact"
      ><div class="metric-item">
        <span>Longevity</span
        ><strong>{{
          metrics.longevity?.sourceScale
            ? metrics.longevity.sourceValue +
              " / " +
              metrics.longevity.sourceScale
            : longevity(metrics.longevity?.value)
        }}</strong
        ><small v-if="metrics.longevity"
          ><span v-if="metrics.longevity.sourceRatingCount"
            >{{ metrics.longevity.sourceRatingCount }} votes · </span
          >{{ origin(metrics.longevity) }} · {{ metrics.longevity.checkedAt
          }}<a
            v-if="metrics.longevity.sourceUrl"
            :href="metrics.longevity.sourceUrl"
            target="_blank"
            rel="noopener noreferrer"
            >View source</a
          ></small
        >
      </div>
      <div class="metric-item">
        <span>{{
          metrics.projection?.kind === "community"
            ? "Community sillage"
            : "Projection / sillage"
        }}</span><strong>{{
          metrics.projection?.sourceScale
            ? metrics.projection.sourceValue +
              " / " +
              metrics.projection.sourceScale
            : projection(metrics.projection?.value)
        }}</strong
        ><small v-if="metrics.projection"
          ><span v-if="metrics.projection.sourceRatingCount"
            >{{ metrics.projection.sourceRatingCount }} votes · </span
          >{{ origin(metrics.projection) }} · {{ metrics.projection.checkedAt
          }}<a
            v-if="metrics.projection.sourceUrl"
            :href="metrics.projection.sourceUrl"
            target="_blank"
            rel="noopener noreferrer"
            >View source</a
          ></small
        >
      </div></template
    >
    <p
      v-if="!compact && metrics.projection?.kind === 'community'"
      class="collection-notice"
    >
      Community scores retain their original scale; no duration in hours is
      estimated. Community sillage describes the perceived trail; it does not
      precisely measure projection around the skin.
    </p>
  </div>
</template>
