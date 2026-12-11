<script>
import { seasons, occasions } from "../../utils/discovery.js";
export default {
  props: { perfume: Object },
  data() {
    return { seasons, occasions };
  },
};
</script>
<template>
  <section class="usage-profile" v-if="perfume.usage">
    <h3>{{ $t("Quand le porter ?") }}</h3>
    <div class="filter-chips">
      <span
        v-for="option in [...seasons, ...occasions].filter((o) =>
          [...perfume.usage.seasons, ...perfume.usage.occasions].includes(o.id),
        )"
        :key="option.id"
        class="chip"
        >{{ $t(option.label) }}</span
      >
    </div>
    <p class="collection-notice">
      {{
        $t(
          "Conseils éditoriaux fondés sur les accords renseignés, à adapter à vos goûts et au dosage.",
        )
      }}
    </p>
  </section>
</template>
