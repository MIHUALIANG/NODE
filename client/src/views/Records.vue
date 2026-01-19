<template>
  <div class="records-view">
    <div class="max-w-7xl mx-auto">
      <header class="mb-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-welcome font-semibold text-text-main mb-1">
              All Records
            </h1>
            <p class="text-body text-text-secondary">
              Total {{ entries.length }} Entries
            </p>
          </div>
          <button
            @click="goToEditor"
            class="finance-button-primary flex items-center gap-2"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
            New Entry
          </button>
        </div>
      </header>

      <div
        v-if="loading"
        class="flex flex-col items-center justify-center py-20"
      >
        <div
          class="w-12 h-12 border-4 border-primary-blue/30 border-t-primary-blue rounded-full animate-spin mb-4"
        ></div>
        <div class="text-text-secondary">Loading...</div>
      </div>

      <div
        v-else-if="entries.length === 0"
        class="flex flex-col items-center justify-center py-20 px-4"
      >
        <div
          class="w-24 h-24 mb-6 bg-bg-card rounded-2xl flex items-center justify-center shadow-card"
        >
          <svg
            class="w-12 h-12 text-text-tertiary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        </div>
        <h2 class="text-2xl font-semibold text-text-main mb-2">
          No Entries Yet
        </h2>
        <p class="text-body text-text-secondary mb-6 text-center">
          Start recording your thoughts, moods and ideas
        </p>
        <button
          @click="goToEditor"
          class="finance-button-primary flex items-center gap-2"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
          Create First Entry
        </button>
      </div>

      <div v-else>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <EntryCard
            v-for="entry in entries"
            :key="entry.id"
            :entry="entry"
            @click="viewEntry"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { entriesApi } from "@/api/entries";
import EntryCard from "@/components/EntryCard.vue";

const router = useRouter();
const entries = ref([]);
const loading = ref(true);

onMounted(async () => {
  await loadEntries();
});

const loadEntries = async () => {
  try {
    loading.value = true;
    const data = await entriesApi.getAll();
    entries.value = data;
  } catch (error) {
    console.error("Failed to load entries:", error);
  } finally {
    loading.value = false;
  }
};

const goToEditor = () => {
  router.push("/editor");
};

const viewEntry = (entry) => {
  router.push(`/entry/${entry.id}`);
};
</script>
