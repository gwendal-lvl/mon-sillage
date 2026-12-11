<script>
import {
  normalizeObservation,
  validateObservation,
  commentMaxLength,
} from "../../utils/storage.js";

export default {
  props: { observation: Object },
  emits: ["save"],
  data() {
    return {
      draft: normalizeObservation(this.observation),
      error: "",
      commentMaxLength,
    };
  },
  watch: {
    observation: {
      deep: true,
      handler(value) {
        this.draft = normalizeObservation(value);
        this.error = "";
      },
    },
  },
  methods: {
    submit() {
      const checked = validateObservation(this.draft);
      if (!checked.ok) {
        this.error = checked.error;
        return;
      }
      this.error = "";
      const now = new Date();
      const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
      ].join("-");
      this.$emit("save", {
        ...checked.value,
        updatedAt: today,
      });
    },
  },
};
</script>
<template>
  <details class="observations-panel">
    <summary>{{ $t("Mon essai et mes observations") }}</summary>
    <p>
      {{
        $t(
          "Votre prix et votre ressenti personnel complètent les données absentes. Ils sont enregistrés uniquement dans ce navigateur et utilisés pour les filtres et les tris.",
        )
      }}
    </p>
    <form class="observations-form" @submit.prevent="submit">
      <div>
        <label for="observation-rating">{{ $t("Ma note sur 10") }}</label>
        <input
          id="observation-rating"
          v-model="draft.rating"
          type="number"
          min="0"
          max="10"
          step="any"
          inputmode="decimal"
          :placeholder="$t('Sans note')"
        />
      </div>
      <div>
        <label for="observation-date">{{ $t("Date de mon essai") }}</label>
        <input id="observation-date" v-model="draft.testedAt" type="date" />
      </div>
      <div class="observation-comment-field">
        <label for="observation-comment">{{
          $t("Mon ressenti en quelques mots")
        }}</label>
        <textarea
          id="observation-comment"
          v-model="draft.comment"
          rows="3"
          :maxlength="commentMaxLength"
          :placeholder="
            $t('Sur ma peau, les notes qui ressortent, mon envie de le porter…')
          "
          aria-describedby="observation-comment-count"
        ></textarea>
        <small id="observation-comment-count">{{
          $t("{count} / 500 caractères", { count: draft.comment.length })
        }}</small>
      </div>
      <p class="observation-journal-hint">
        {{
          $t(
            "Votre dernier essai pour ce parfum apparaîtra dans le journal de votre collection.",
          )
        }}
      </p>
      <div>
        <label for="observation-price">{{
          $t("Prix du flacon (€)")
        }}</label><input
          id="observation-price"
          v-model="draft.priceAmount"
          type="number"
          min="0.01"
          max="1000000"
          step="0.01"
          inputmode="decimal"
        />
      </div>
      <div>
        <label for="observation-volume">{{ $t("Volume (ml)") }}</label><input
          id="observation-volume"
          v-model="draft.volumeMl"
          type="number"
          min="1"
          max="5000"
          step="1"
          required
        />
      </div>
      <div>
        <label for="observation-longevity">{{
          $t("Tenue ressentie")
        }}</label><select id="observation-longevity" v-model="draft.longevity">
          <option value="">{{ $t("Non renseignée") }}</option>
          <option
            v-for="(label, index) in [
              'Très courte',
              'Courte',
              'Moyenne',
              'Longue',
              'Très longue',
            ]"
            :key="label"
            :value="index + 1"
          >
            {{ $t(label) }}
          </option>
        </select>
      </div>
      <div>
        <label for="observation-projection">{{
          $t("Projection ressentie")
        }}</label><select
          id="observation-projection"
          v-model="draft.projection"
        >
          <option value="">{{ $t("Non renseignée") }}</option>
          <option
            v-for="(label, index) in [
              'Intime',
              'Modérée',
              'Forte',
              'Très forte',
            ]"
            :key="label"
            :value="index + 1"
          >
            {{ $t(label) }}
          </option>
        </select>
      </div>
      <p v-if="error" class="journal-error" role="alert">{{ $t(error) }}</p>
      <button class="button primary small" type="submit">
        {{ $t("Enregistrer mes observations") }}
      </button>
    </form>
  </details>
</template>
