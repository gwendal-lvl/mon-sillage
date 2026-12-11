<script>
import accords from "../../data/accords.json";
export default {
  props: { ids: Array },
  emits: ["select"],
  computed: {
    entries() {
      return (this.ids || [])
        .map((id) => accords.find((accord) => accord.id === id))
        .filter(Boolean);
    },
  },
};
</script>
<template>
  <section v-if="entries.length" class="accord-profile">
    <h3>Accords and facets</h3>
    <div class="accord-profile-grid">
      <button
        v-for="accord in entries"
        :key="accord.id"
        :style="{ borderLeftColor: accord.color }"
        @click="$emit('select', accord.id)"
      >
        {{ accord.label }}
      </button>
    </div>
    <p>
      Facets identified from the listed accords and notes. No percentages or
      intensity measurements.
    </p>
  </section>
</template>
