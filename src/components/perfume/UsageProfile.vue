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
    <h3>When to wear it?</h3>
    <div class="filter-chips">
      <span
        v-for="option in [...seasons, ...occasions].filter((o) =>
          [...perfume.usage.seasons, ...perfume.usage.occasions].includes(o.id),
        )"
        :key="option.id"
        class="chip"
        >{{ option.label }}</span
      >
    </div>
    <p class="collection-notice">
      Editorial advice based on documented accords; adapt it to your taste and
      application.
    </p>
  </section>
</template>
