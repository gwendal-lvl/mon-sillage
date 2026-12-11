<script>
export default {
  props: {
    title: String,
    options: Array,
    modelValue: [String, Array],
    multiple: Boolean,
  },
  emits: ["update:modelValue"],
  methods: {
    selected(id) {
      return this.multiple
        ? this.modelValue.includes(id)
        : this.modelValue === id;
    },
    choose(id) {
      if (!this.multiple) {
        this.$emit("update:modelValue", id);
        return;
      }
      const values = this.selected(id)
        ? this.modelValue.filter((value) => value !== id)
        : [...this.modelValue, id];
      this.$emit("update:modelValue", values);
    },
  },
};
</script>

<template>
  <fieldset class="quiz-question">
    <legend>{{ $t(title) }}</legend>
    <p v-if="multiple" class="quiz-question-hint">
      {{ $t("Plusieurs choix possibles") }}
    </p>
    <div class="quiz-options" :class="{ 'quiz-multiple': multiple }">
      <button
        v-for="option in options"
        :key="option.id"
        type="button"
        class="quiz-option"
        :class="{ selected: selected(option.id) }"
        :aria-pressed="selected(option.id)"
        :aria-label="$t(option.label)"
        :style="
          option.color
            ? { borderLeftColor: option.color, borderLeftWidth: '5px' }
            : {}
        "
        @click="choose(option.id)"
      >
        <span>{{ $t(option.label) }}</span><small v-if="option.description">{{
          $t(option.description)
        }}</small>
      </button>
    </div>
  </fieldset>
</template>
