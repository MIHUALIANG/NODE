<template>
  <div class="home-view min-h-screen bg-bg-primary">
    <header
      class="bg-bg-secondary/80 backdrop-blur-md border-b border-bg-tertiary sticky top-0 z-10"
    >
      <div
        class="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between"
      >
        <div class="flex items-center gap-3">
          <div
            class="w-8 h-8 bg-gradient-to-br from-accent to-purple-500 rounded-lg flex items-center justify-center"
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
          <h1 class="text-xl font-semibold text-text-primary">Dark Diary</h1>
        </div>
        <div class="flex items-center gap-4">
          <div
            class="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-bg-tertiary rounded-lg"
          >
            <svg
              class="w-4 h-4 text-accent"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span class="text-sm text-text-secondary">{{ currentDate }}</span>
          </div>
          <button
            @click="goToEditor"
            class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent to-purple-500 hover:from-accent-hover hover:to-purple-600 text-white rounded-lg text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <svg
              class="w-4 h-4"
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
            新建记录
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-4xl mx-auto px-6 py-8">
      <div
        v-if="loading"
        class="flex flex-col items-center justify-center py-20"
      >
        <div
          class="w-12 h-12 border-3 border-accent border-t-transparent rounded-full animate-spin mb-4"
        ></div>
        <div class="text-text-secondary">加载中...</div>
      </div>

      <div v-else-if="entries.length === 0" class="text-center py-20">
        <div
          class="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-bg-tertiary to-bg-secondary rounded-2xl flex items-center justify-center"
        >
          <svg
            class="w-12 h-12 text-text-secondary opacity-50"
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
        <h2 class="text-2xl font-medium text-text-primary mb-2">还没有记录</h2>
        <p class="text-text-secondary mb-6">开始记录你的想法、心情和创意吧</p>
        <button
          @click="goToEditor"
          class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent to-purple-500 hover:from-accent-hover hover:to-purple-600 text-white rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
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

      <div v-else>
        <div
          class="mb-8 p-6 bg-gradient-to-r from-bg-tertiary to-bg-secondary rounded-xl border border-bg-tertiary"
        >
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-lg font-medium text-text-primary mb-1">
                欢迎回来
              </h2>
              <p class="text-sm text-text-secondary">
                你已经记录了 {{ entries.length }} 条回忆
              </p>
            </div>
            <div class="flex gap-4">
              <div class="text-center">
                <div class="text-2xl font-bold text-accent">
                  {{ entries.length }}
                </div>
                <div class="text-xs text-text-secondary">总记录</div>
              </div>
              <div class="w-px bg-bg-tertiary"></div>
              <div class="text-center">
                <div class="text-2xl font-bold text-purple-400">
                  {{ todayEntries }}
                </div>
                <div class="text-xs text-text-secondary">今日</div>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-4">
          <EntryCard
            v-for="entry in entries"
            :key="entry.id"
            :entry="entry"
            @click="viewEntry"
          />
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
