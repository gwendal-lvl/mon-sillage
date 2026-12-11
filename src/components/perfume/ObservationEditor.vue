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
    <summary>My test and observations</summary>
    <p>
      Your price and personal impressions can fill missing information. They are
      saved only in this browser and used for filtering and sorting.
    </p>
    <form class="observations-form" @submit.prevent="submit">
      <div>
        <label for="observation-rating">My rating out of 10</label>
        <input
          id="observation-rating"
          v-model="draft.rating"
          type="number"
          min="0"
          max="10"
          step="any"
          inputmode="decimal"
          placeholder="No rating"
        />
      </div>
      <div>
        <label for="observation-date">Test date</label>
        <input id="observation-date" v-model="draft.testedAt" type="date" />
      </div>
      <div class="observation-comment-field">
        <label for="observation-comment">My impressions in a few words</label>
        <textarea
          id="observation-comment"
          v-model="draft.comment"
          rows="3"
          :maxlength="commentMaxLength"
          :placeholder="'On my skin, the notes that stand out, when I would wear it…'"
          aria-describedby="observation-comment-count"
        ></textarea>
        <small id="observation-comment-count">{{
          $format("{count} / 500 characters", { count: draft.comment.length })
        }}</small>
      </div>
      <p class="observation-journal-hint">
        Your latest test of this perfume will appear in your collection journal.
      </p>
      <div>
        <label for="observation-price">Bottle price (€)</label
        ><input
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
        <label for="observation-volume">Volume (ml)</label
        ><input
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
        <label for="observation-longevity">My experience of longevity</label
        ><select id="observation-longevity" v-model="draft.longevity">
          <option value="">Not available</option>
          <option
            v-for="(label, index) in [
              'Very short',
              'Short',
              'Moderate',
              'Long',
              'Very long',
            ]"
            :key="label"
            :value="index + 1"
          >
            {{ label }}
          </option>
        </select>
      </div>
      <div>
        <label for="observation-projection">My experience of projection</label
        ><select id="observation-projection" v-model="draft.projection">
          <option value="">Not available</option>
          <option
            v-for="(label, index) in [
              'Intimate',
              'Moderate',
              'Strong',
              'Very strong',
            ]"
            :key="label"
            :value="index + 1"
          >
            {{ label }}
          </option>
        </select>
      </div>
      <p v-if="error" class="journal-error" role="alert">{{ error }}</p>
      <button class="button primary small" type="submit">
        Save my observations
      </button>
    </form>
  </details>
</template>
