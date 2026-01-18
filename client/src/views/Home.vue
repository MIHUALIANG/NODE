<template>
  <div class="home-view min-h-screen bg-ios-bg-primary">
    <div
      class="ios-blur bg-ios-bg-secondary/80 sticky top-0 z-10 border-b border-ios-separator"
    >
      <div class="max-w-2xl mx-auto px-4 py-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div
              class="w-8 h-8 bg-ios-blue rounded-xl flex items-center justify-center shadow-ios"
            >
              <svg
                class="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h1 class="text-2xl font-bold text-ios-text-primary">日记</h1>
          </div>
          <button
            @click="goToEditor"
            class="ios-button-primary flex items-center gap-2"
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
            新建
          </button>
        </div>
      </div>
    </div>

    <main class="max-w-2xl mx-auto">
      <div
        v-if="loading"
        class="flex flex-col items-center justify-center py-20"
      >
        <div
          class="w-12 h-12 border-4 border-ios-blue/30 border-t-ios-blue rounded-full animate-spin mb-4"
        ></div>
        <div class="text-ios-text-secondary">加载中...</div>
      </div>

      <div
        v-else-if="entries.length === 0"
        class="flex flex-col items-center justify-center py-20 px-4"
      >
        <div
          class="w-20 h-20 mb-6 bg-ios-bg-tertiary rounded-2xl flex items-center justify-center"
        >
          <svg
            class="w-10 h-10 text-ios-text-secondary opacity-50"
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
        <h2 class="text-xl font-semibold text-ios-text-primary mb-2">
          还没有记录
        </h2>
        <p class="text-ios-text-secondary mb-6 text-center">
          开始记录你的想法、心情和创意吧
        </p>
        <button
          @click="goToEditor"
          class="ios-button-primary flex items-center gap-2"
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
          创建第一条记录
        </button>
      </div>

      <div v-else class="animate-ios-fade-in">
        <div class="bg-ios-bg-tertiary rounded-ios-lg p-4 mb-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-lg font-semibold text-ios-text-primary mb-1">
                统计
              </h2>
              <p class="text-sm text-ios-text-secondary">
                共 {{ entries.length }} 条记录
              </p>
            </div>
            <div class="flex gap-6">
              <div class="text-center">
                <div class="text-3xl font-bold text-ios-blue">
                  {{ entries.length }}
                </div>
                <div class="text-xs text-ios-text-secondary">全部</div>
              </div>
              <div class="w-px bg-ios-separator"></div>
              <div class="text-center">
                <div class="text-3xl font-bold text-ios-blue">
                  {{ todayEntries }}
                </div>
                <div class="text-xs text-ios-text-secondary">今日</div>
              </div>
            </div>
          </div>
        </div>

        <div class="ios-card rounded-ios-lg overflow-hidden">
          <div class="divide-y divide-ios-separator">
            <EntryCard
              v-for="entry in entries"
              :key="entry.id"
              :entry="entry"
              @click="viewEntry"
            />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { entriesApi } from "@/api/entries";
import EntryCard from "@/components/EntryCard.vue";

const router = useRouter();
const entries = ref([]);
const loading = ref(true);
const currentDate = ref("");

const todayEntries = computed(() => {
  const today = new Date().toISOString().split("T")[0];
  return entries.value.filter((entry) => entry.date === today).length;
});

onMounted(async () => {
  await loadEntries();
  updateCurrentDate();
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

const updateCurrentDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  currentDate.value = `${year}-${month}-${day}`;
};

const goToEditor = () => {
  router.push("/editor");
};

const viewEntry = (entry) => {
  router.push(`/entry/${entry.id}`);
};
</script>
