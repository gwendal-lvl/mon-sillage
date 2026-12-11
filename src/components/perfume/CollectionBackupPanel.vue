<script>
import {
  createCollectionBackup,
  parseCollectionBackup,
  backupMaxBytes,
} from "../../utils/storage.js";

export default {
  props: {
    perfumes: { type: Array, default: () => [] },
    collection: { type: Object, required: true },
    observations: { type: Object, default: () => ({}) },
  },
  emits: ["restore"],
  data() {
    return {
      pending: null,
      error: "",
      status: "",
      filename: "",
      reading: false,
      readToken: 0,
    };
  },
  computed: {
    pendingCount() {
      if (!this.pending) return 0;
      return new Set(Object.values(this.pending.collection).flat()).size;
    },
  },
  methods: {
    exportBackup() {
      this.error = "";
      this.status = "";
      let url;
      try {
        const backup = createCollectionBackup(
          this.collection,
          this.observations,
          this.perfumes,
        );
        const blob = new Blob([JSON.stringify(backup, null, 2)], {
          type: "application/json;charset=utf-8",
        });
        url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download =
          "mon-sillage-" + backup.exportedAt.slice(0, 10) + ".json";
        document.body.appendChild(link);
        link.click();
        link.remove();
        this.status = "Sauvegarde JSON préparée.";
      } catch {
        this.error = "Impossible de préparer la sauvegarde.";
      } finally {
        if (url) setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
    },
    async chooseFile(event) {
      const token = ++this.readToken;
      const file = event.target.files?.[0];
      this.pending = null;
      this.error = "";
      this.status = "";
      this.filename = file?.name || "";
      this.reading = false;
      if (!file) return;
      if (file.size > backupMaxBytes) {
        this.error = "Le fichier dépasse la limite de 2 Mo.";
        return;
      }
      this.reading = true;
      try {
        const text = await file.text();
        if (token !== this.readToken) return;
        const checked = parseCollectionBackup(text, this.perfumes);
        if (!checked.ok) {
          this.error = checked.error;
          return;
        }
        this.pending = checked.payload;
      } catch {
        if (token === this.readToken)
          this.error = "Impossible de lire ce fichier.";
      } finally {
        if (token === this.readToken) this.reading = false;
      }
    },
    cancelImport() {
      this.readToken++;
      this.pending = null;
      this.filename = "";
      this.reading = false;
      this.error = "";
      this.status = "";
      if (this.$refs.fileInput) this.$refs.fileInput.value = "";
    },
    restore() {
      if (!this.pending) return;
      this.$emit("restore", this.pending);
      this.cancelImport();
      this.status = "Collection et observations remplacées.";
    },
  },
};
</script>

<template>
  <details class="collection-backup-panel">
    <summary>{{ $t("Sauvegarder ou restaurer ma collection") }}</summary>
    <div class="collection-backup-content">
      <p>
        {{
          $t(
            "Exportez vos favoris, vos listes et vos observations dans un fichier JSON pour les retrouver sur un autre appareil.",
          )
        }}
      </p>
      <button
        class="button secondary small"
        type="button"
        @click="exportBackup"
      >
        {{ $t("Télécharger ma sauvegarde") }}
      </button>
      <div class="backup-import">
        <label for="collection-backup-file">{{
          $t("Choisir une sauvegarde JSON")
        }}</label>
        <p id="collection-backup-warning" class="backup-warning">
          {{
            $t(
              "La restauration remplacera vos favoris, vos listes et toutes vos observations actuelles. Téléchargez votre sauvegarde avant de continuer.",
            )
          }}
        </p>
        <input
          id="collection-backup-file"
          ref="fileInput"
          type="file"
          accept=".json,application/json"
          aria-describedby="collection-backup-warning"
          @change="chooseFile"
        />
      </div>
      <p v-if="reading" role="status">{{ $t("Lecture du fichier…") }}</p>
      <div v-if="pending" class="backup-preview">
        <h3>{{ $t("Sauvegarde vérifiée") }}</h3>
        <p class="backup-filename">{{ filename }}</p>
        <p>
          {{
            $t(
              "Parfums dans les listes : {count} · Observations : {observations}",
              {
                count: pendingCount,
                observations: Object.keys(pending.observations).length,
              },
            )
          }}
        </p>
        <p>
          {{
            $t("Identifiants inconnus ignorés : {count}.", {
              count: pending.ignoredUnknownCount,
            })
          }}
        </p>
        <p>
          {{
            $t(
              "Seules les références présentes dans le catalogue seront restaurées.",
            )
          }}
        </p>
        <div class="backup-actions">
          <button class="button primary small" type="button" @click="restore">
            {{ $t("Remplacer ma collection et mes observations") }}
          </button>
          <button
            class="button secondary small"
            type="button"
            @click="cancelImport"
          >
            {{ $t("Annuler") }}
          </button>
        </div>
      </div>
      <p v-if="error" class="journal-error" role="alert">
        {{ $t(error) }}
        {{ $t("Votre collection actuelle n’a pas été modifiée.") }}
      </p>
      <p v-if="status" class="backup-status" role="status">{{ $t(status) }}</p>
    </div>
  </details>
</template>
