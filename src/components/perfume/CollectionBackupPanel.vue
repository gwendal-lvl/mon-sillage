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
        this.status = "JSON backup prepared.";
      } catch {
        this.error = "Unable to prepare the backup.";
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
        this.error = "The file exceeds the 2 MB limit.";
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
        if (token === this.readToken) this.error = "Unable to read this file.";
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
      this.status = "Collection and observations replaced.";
    },
  },
};
</script>

<template>
  <details class="collection-backup-panel">
    <summary>Back up or restore my collection</summary>
    <div class="collection-backup-content">
      <p>
        Export your favourites, lists and observations to a JSON file to use
        them on another device.
      </p>
      <button
        class="button secondary small"
        type="button"
        @click="exportBackup"
      >
        Download my backup
      </button>
      <div class="backup-import">
        <label for="collection-backup-file">Choose a JSON backup</label>
        <p id="collection-backup-warning" class="backup-warning">
          Restoring will replace your current favourites, lists and all
          observations. Download a backup before continuing.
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
      <p v-if="reading" role="status">Reading file…</p>
      <div v-if="pending" class="backup-preview">
        <h3>Backup checked</h3>
        <p class="backup-filename">{{ filename }}</p>
        <p>
          {{
            $format(
              "Perfumes in lists: {count} · Observations: {observations}",
              {
                count: pendingCount,
                observations: Object.keys(pending.observations).length,
              },
            )
          }}
        </p>
        <p>
          {{
            $format("Unknown identifiers ignored: {count}.", {
              count: pending.ignoredUnknownCount,
            })
          }}
        </p>
        <p>Only perfumes present in the catalogue will be restored.</p>
        <div class="backup-actions">
          <button class="button primary small" type="button" @click="restore">
            Replace my collection and observations
          </button>
          <button
            class="button secondary small"
            type="button"
            @click="cancelImport"
          >
            Cancel
          </button>
        </div>
      </div>
      <p v-if="error" class="journal-error" role="alert">
        {{ error }}
        Your current collection has not been changed.
      </p>
      <p v-if="status" class="backup-status" role="status">{{ status }}</p>
    </div>
  </details>
</template>
