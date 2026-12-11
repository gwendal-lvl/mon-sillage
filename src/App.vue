<script>
import perfumes from "./data/perfumes.json";
import notes from "./data/notes.json";
import AppHeader from "./components/layout/AppHeader.vue";
import AppFooter from "./components/layout/AppFooter.vue";
import AppIcon from "./components/AppIcon.vue";
import CatalogView from "./views/CatalogView.vue";
import CollectionView from "./views/CollectionView.vue";
import CompareView from "./views/CompareView.vue";
import NotesView from "./views/NotesView.vue";
import FindPerfumeView from "./views/FindPerfumeView.vue";
import PerfumeDetails from "./components/perfume/PerfumeDetails.vue";
import {
  loadCollection,
  saveCollection,
  loadObservations,
  saveObservations,
} from "./utils/storage.js";
import accords from "./data/accords.json";
import marketData from "./data/market-data.json";
import fragranceInfo from "./data/fragrance-info.json";
import {
  accordIdsFor,
  metricsFor,
  filterCatalogue,
  sortCatalogue,
} from "./utils/catalogue.js";
import { language, setLanguage } from "./utils/i18n.js";
import { usageProfile, matchesEdit } from "./utils/discovery.js";

function emptyFilters() {
  return {
    search: "",
    type: "all",
    family: "",
    brand: "",
    notes: [],
    noteMode: "any",
    sort: "selection",
    accords: [],
    accordMode: "all",
    excludedNotes: [],
    concentration: "",
    collection: "all",
    priceMin: "",
    priceMax: "",
    minimumLongevity: "",
    minimumProjection: "",
    hasPrice: false,
    hasPerformance: false,
    season: "",
    occasion: "",
    edit: "",
  };
}

export default {
  components: {
    AppHeader,
    AppFooter,
    AppIcon,
    CatalogView,
    CollectionView,
    CompareView,
    NotesView,
    FindPerfumeView,
    PerfumeDetails,
  },

  // data contient les valeurs qui changent et que Vue affiche automatiquement.
  data() {
    return {
      perfumes,
      notes,
      language,
      accords,
      observations: loadObservations(),
      activePage: "catalog",
      collectionTab: "favorites",
      filters: emptyFilters(),
      collection: loadCollection(),
      // Deux emplacements fixes : retirer le premier ne déplace pas le second.
      compareIds: ["", ""],
      currentPerfume: null,
      toast: "",
      toastTimer: null,
      previousFocus: null,
    };
  },

  // computed recalcule la sélection quand une recherche ou un filtre change.
  computed: {
    brands() {
      return [...new Set(this.perfumes.map((p) => p.brand))].sort((a, b) =>
        a.localeCompare(b, "fr"),
      );
    },
    filterNotes() {
      return this.notes;
    },
    catalogue() {
      return this.perfumes.map((perfume) => {
        const enriched = {
          ...perfume,
          accordIds: accordIdsFor(perfume, this.accords, this.notes),
          metrics: metricsFor(perfume.id, marketData, this.observations),
          info: fragranceInfo[perfume.id] || {},
        };
        return { ...enriched, usage: usageProfile(enriched) };
      });
    },
    families() {
      return [...new Set(this.perfumes.map((p) => p.family))].sort();
    },
    concentrations() {
      return [...new Set(this.perfumes.map((p) => p.concentration))].sort();
    },
    selectedForComparison() {
      return this.compareIds
        .map((id) => this.catalogue.find((perfume) => perfume.id === id))
        .filter(Boolean);
    },
    filteredPerfumes() {
      const filtered = filterCatalogue(
        this.catalogue,
        this.filters,
        this.collection,
      );
      return sortCatalogue(
        filtered.filter((p) => matchesEdit(p, this.filters.edit)),
        this.filters.sort,
        this.language.locale,
      );
    },
  },

  methods: {
    restoreCollection(payload) {
      this.collection = payload.collection;
      this.observations = payload.observations;
      const collectionSaved = saveCollection(this.collection);
      const observationsSaved = saveObservations(this.observations);
      this.notify(
        this.$t(
          collectionSaved && observationsSaved
            ? "Sauvegarde restaurée."
            : "Restauration effectuée pour cette visite uniquement.",
        ),
      );
    },
    saveObservation(observation) {
      this.observations[this.currentPerfume.id] = observation;
      const saved = saveObservations(this.observations);
      this.currentPerfume = this.catalogue.find(
        (p) => p.id === this.currentPerfume.id,
      );
      this.notify(
        this.$t(
          saved
            ? "Observations enregistrées."
            : "Observations conservées pour cette visite uniquement.",
        ),
      );
    },
    exploreAccord(id) {
      this.closePerfume();
      this.resetFilters();
      this.filters.accords = [id];
      this.navigate("catalog");
      this.$nextTick(() =>
        document.getElementById("catalogue")?.scrollIntoView(),
      );
    },
    changeLanguage(locale) {
      setLanguage(locale);
      this.toast = "";
    },
    // Ces méthodes sont déclenchées par les clics et les événements des composants.
    navigate(page) {
      if (page === "favorites") {
        this.collectionTab = "favorites";
        page = "collection";
      }
      this.activePage = [
        "catalog",
        "collection",
        "compare",
        "notes",
        "quiz",
      ].includes(page)
        ? page
        : "catalog";
      window.history.replaceState(null, "", `#${this.activePage}`);
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    updateFilters(changes) {
      this.filters = { ...this.filters, ...changes };
    },
    resetFilters() {
      this.filters = emptyFilters();
    },
    notify(message) {
      this.toast = message;
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        this.toast = "";
      }, 3200);
    },
    toggleCollection(list, id) {
      if (this.collection[list].includes(id)) {
        this.collection[list] = this.collection[list].filter(
          (savedId) => savedId !== id,
        );
        this.notify(this.$t("Votre sélection a été mise à jour."));
      } else {
        this.collection[list].push(id);
        this.notify(
          this.$t(
            {
              favorites: "Ajouté à vos favoris.",
              toTry: "Ajouté à vos parfums à tester.",
              owned: "Ajouté à votre collection.",
            }[list],
          ),
        );
      }
      if (!saveCollection(this.collection))
        this.notify(
          this.$t(
            "Sélection conservée pour cette visite. Le stockage du navigateur est indisponible.",
          ),
        );
    },
    toggleCompare(id) {
      const selectedSlot = this.compareIds.indexOf(id);
      const emptySlot = this.compareIds.indexOf("");
      if (selectedSlot !== -1) this.compareIds[selectedSlot] = "";
      else if (emptySlot !== -1) {
        this.compareIds[emptySlot] = id;
        this.notify(this.$t("Ajouté au comparateur."));
      } else
        this.notify(
          this.$t(
            "Deux parfums sont déjà sélectionnés. Retirez-en un pour changer.",
          ),
        );
    },
    selectCompare(index, id) {
      const updated = [...this.compareIds];
      if (id && updated[1 - index] === id) return;
      updated[index] = id;
      this.compareIds = updated;
    },
    openPerfume(perfume) {
      if (!this.currentPerfume) this.previousFocus = document.activeElement;
      this.currentPerfume = perfume;
      document.body.style.overflow = "hidden";
      this.$nextTick(() => {
        this.$refs.dialog.scrollTop = 0;
        this.$refs.closeDialog.focus();
      });
    },
    closePerfume() {
      this.currentPerfume = null;
      document.body.style.overflow = "";
      this.previousFocus?.focus();
    },
    exploreNote(id) {
      this.closePerfume();
      this.resetFilters();
      this.filters.notes = [id];
      this.navigate("catalog");
      this.$nextTick(() =>
        document.getElementById("catalogue")?.scrollIntoView(),
      );
    },
    handleDialogKey(event) {
      if (event.key === "Escape") this.closePerfume();
      // Garder le clavier à l'intérieur de la fiche tant qu'elle est ouverte.
      if (event.key === "Tab") {
        const buttons = this.$refs.dialog.querySelectorAll(
          "button, a[href], input, select, textarea, summary",
        );
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    },
  },
  mounted() {
    this.navigate(window.location.hash.slice(1) || "catalog");
  },
  beforeUnmount() {
    clearTimeout(this.toastTimer);
    document.body.style.overflow = "";
  },
};
</script>

<template>
  <a class="skip-link" href="#main-content">{{ $t("Aller au contenu") }}</a>
  <AppHeader
    :active-page="activePage"
    :favorite-count="collection.favorites.length"
    :locale="language.locale"
    @language="changeLanguage"
    @navigate="navigate"
  />
  <main id="main-content" class="page-shell">
    <CatalogView
      v-if="activePage === 'catalog'"
      :perfumes="filteredPerfumes"
      :total-count="perfumes.length"
      :catalogue="catalogue"
      :accords="accords"
      :families="families"
      :concentrations="concentrations"
      :brand-count="brands.length"
      :filters="filters"
      :brands="brands"
      :notes="filterNotes"
      :collection="collection"
      :compare-ids="compareIds"
      @change="updateFilters"
      @reset="resetFilters"
      @navigate="navigate"
      @open="openPerfume"
      @favorite="toggleCollection('favorites', $event)"
      @try="toggleCollection('toTry', $event)"
      @compare="toggleCompare"
    />
    <CollectionView
      v-else-if="activePage === 'collection'"
      :perfumes="catalogue"
      :collection="collection"
      :compare-ids="compareIds"
      :active-tab="collectionTab"
      :observations="observations"
      @restore="restoreCollection"
      @tab="collectionTab = $event"
      @navigate="navigate"
      @open="openPerfume"
      @favorite="toggleCollection('favorites', $event)"
      @try="toggleCollection('toTry', $event)"
      @compare="toggleCompare"
    />
    <CompareView
      v-else-if="activePage === 'compare'"
      :perfumes="catalogue"
      :compare-ids="compareIds"
      :notes="notes"
      @select="selectCompare"
      @accord="exploreAccord"
      @open="openPerfume"
      @navigate="navigate"
    />
    <NotesView
      v-else-if="activePage === 'notes'"
      :notes="notes"
      :perfumes="catalogue"
      @select="exploreNote"
      @accord="exploreAccord"
    />
    <FindPerfumeView
      v-else-if="activePage === 'quiz'"
      :perfumes="catalogue"
      :collection="collection"
      :compare-ids="compareIds"
      :notes="notes"
      @open="openPerfume"
      @favorite="toggleCollection('favorites', $event)"
      @try="toggleCollection('toTry', $event)"
      @compare="toggleCompare"
    />
  </main>
  <AppFooter />
  <div
    v-if="selectedForComparison.length && activePage !== 'compare'"
    class="compare-tray"
    :aria-label="$t('Parfums sélectionnés pour comparer')"
  >
    <span class="tray-count"
      ><AppIcon name="compare" />{{ selectedForComparison.length }}/2</span
    >
    <div class="tray-items">
      <span
        v-for="perfume in selectedForComparison"
        :key="perfume.id"
        class="tray-item"
        >{{ perfume.name
        }}<button
          :aria-label="
            $t('Retirer {name} du comparateur', { name: perfume.name })
          "
          @click="toggleCompare(perfume.id)"
        >
          <AppIcon name="close" /></button
      ></span>
    </div>
    <button class="button primary small" @click="navigate('compare')">
      {{
        $t(
          selectedForComparison.length === 2 ? "Comparer les deux" : "Comparer",
        )
      }}
    </button>
  </div>
  <div v-if="currentPerfume" class="modal-overlay" @click.self="closePerfume">
    <section
      ref="dialog"
      class="detail-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="perfume-dialog-title"
      @keydown="handleDialogKey"
    >
      <button
        ref="closeDialog"
        class="modal-close icon-button"
        :aria-label="$t('Fermer la fiche')"
        @click="closePerfume"
      >
        <AppIcon name="close" /></button
      ><PerfumeDetails
        :key="currentPerfume.id"
        :perfume="currentPerfume"
        :notes="notes"
        :catalogue="catalogue"
        @open="openPerfume"
        :observation="observations[currentPerfume.id] || {}"
        @save-observation="saveObservation"
        @accord="exploreAccord"
        :favorite="collection.favorites.includes(currentPerfume.id)"
        :to-try="collection.toTry.includes(currentPerfume.id)"
        :owned="collection.owned.includes(currentPerfume.id)"
        @favorite="toggleCollection('favorites', $event)"
        @try="toggleCollection('toTry', $event)"
        @owned="toggleCollection('owned', $event)"
        @compare="toggleCompare"
        @note="exploreNote"
      />
    </section>
  </div>
  <div class="toast-region" role="status" aria-live="polite">
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>
