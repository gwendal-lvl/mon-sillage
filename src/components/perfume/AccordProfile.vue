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
    <h3>{{ $t("Accords et facettes") }}</h3>
    <div class="accord-profile-grid">
      <button
        v-for="accord in entries"
        :key="accord.id"
        :style="{ borderLeftColor: accord.color }"
        @click="$emit('select', accord.id)"
      >
        {{ $accordLabel(accord) }}
      </button>
    </div>
    <p>
      {{
        $t(
          "Facettes repérées dans les accords et les notes renseignés. Sans pourcentage ni mesure d’intensité.",
        )
      }}
    </p>
  </section>
</template>
