<script>
import { similarPerfumes } from "../../utils/discovery.js";
import accords from "../../data/accords.json";
export default {
  props: { perfume: Object, catalogue: Array, notes: Array },
  emits: ["open"],
  computed: {
    results() {
      return similarPerfumes(this.perfume, this.catalogue || []);
    },
  },
  methods: {
    noteName(id) {
      return this.$noteLabel(this.notes.find((n) => n.id === id));
    },
    accordName(id) {
      return this.$accordLabel(accords.find((a) => a.id === id));
    },
  },
};
</script>
<template>
  <section v-if="results.length" class="similar-section">
    <h3>{{ $t("Découvrir des parfums similaires") }}</h3>
    <p class="collection-notice">
      {{
        $t(
          "Des pistes selon les notes et accords communs, sans garantie de sentir la même chose.",
        )
      }}
    </p>
    <div class="similar-list">
      <button
        v-for="result in results"
        :key="result.perfume.id"
        class="similar-item"
        @click="$emit('open', result.perfume)"
      >
        <img :src="result.perfume.image" alt="" loading="lazy" />
        <span
          ><small>{{ result.perfume.brand }}</small
          ><strong>{{ result.perfume.name }}</strong>
          <span v-if="result.sharedNotes.length"
            >{{ $t("Notes communes") }} :
            {{ result.sharedNotes.slice(0, 4).map(noteName).join(", ") }}</span
          >
          <span v-else
            >{{ $t("Accords communs") }} :
            {{
              result.sharedAccords.slice(0, 4).map(accordName).join(", ")
            }}</span
          > </span
        ><span aria-hidden="true">↗</span>
      </button>
    </div>
  </section>
</template>
