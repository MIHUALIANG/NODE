<template>
  <div class="home-view">
    <div class="max-w-7xl mx-auto">
      <header class="mb-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-welcome font-semibold text-text-main mb-1">
              Welcome Back
            </h1>
            <p class="text-body text-text-secondary">
              {{ currentDate }}
            </p>
          </div>
          <div class="flex items-center gap-3">
            <button
              class="w-10 h-10 rounded-xl bg-bg-card flex items-center justify-center hover:bg-bg-main transition-colors"
            >
              <svg
                class="w-5 h-5 text-text-secondary"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <button
              class="w-10 h-10 rounded-xl bg-bg-card flex items-center justify-center hover:bg-bg-main transition-colors relative"
            >
              <svg
                class="w-5 h-5 text-text-secondary"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span
                class="absolute top-1 right-1 w-2 h-2 bg-accent-yellow rounded-full"
              ></span>
            </button>
          </div>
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

      <div v-else class="animate-finance-fade-in">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div class="finance-card p-6">
            <div class="flex items-center justify-between mb-4">
              <div
                class="w-12 h-12 rounded-xl bg-primary-blue/10 flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6 text-primary-blue"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <span class="text-caption text-text-secondary"
                >Total Entries</span
              >
            </div>
            <div class="finance-stat-number">
              {{ entries.length }}
            </div>
            <div class="finance-stat-label mt-1">Entries</div>
          </div>

          <div class="finance-card p-6">
            <div class="flex items-center justify-between mb-4">
              <div
                class="w-12 h-12 rounded-xl bg-accent-yellow/20 flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6 text-accent-yellow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12,6 12,12 16,14" />
                </svg>
              </div>
              <span class="text-caption text-text-secondary"
                >Today's Entries</span
              >
            </div>
            <div class="finance-stat-number">
              {{ todayEntries }}
            </div>
            <div class="finance-stat-label mt-1">Entries</div>
          </div>

          <div class="finance-card p-6">
            <div class="flex items-center justify-between mb-4">
              <div
                class="w-12 h-12 rounded-xl bg-primary-blue/10 flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6 text-primary-blue"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <span class="text-caption text-text-secondary">Mood Entries</span>
            </div>
            <div class="finance-stat-number">
              {{ moodEntries }}
            </div>
            <div class="finance-stat-label mt-1">Entries</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div class="finance-card p-6">
            <div class="flex items-center gap-3 mb-4">
              <div
                class="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center"
              >
                <svg
                  class="w-5 h-5 text-primary-blue"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path d="M7 12l3-3 3 3M17 12l-3 3-3-3M14 7l-4 14" />
                </svg>
              </div>
              <h3 class="text-title font-semibold text-text-main">
                Weekly Trend
              </h3>
            </div>
            <div class="h-64">
              <Line
                v-if="weeklyData.labels.length > 0"
                :data="weeklyData"
                :options="chartOptions"
              />
              <div
                v-else
                class="h-full flex items-center justify-center text-text-secondary"
              >
                No Data
              </div>
            </div>
          </div>

          <div class="finance-card p-6">
            <div class="flex items-center gap-3 mb-4">
              <div
                class="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center"
              >
                <svg
                  class="w-5 h-5 text-primary-blue"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  <path d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                </svg>
              </div>
              <h3 class="text-title font-semibold text-text-main">
                Mood Distribution
              </h3>
            </div>
            <div class="h-64">
              <Doughnut
                v-if="moodData.labels.length > 0"
                :data="moodData"
                :options="doughnutOptions"
              />
              <div
                v-else
                class="h-full flex items-center justify-center text-text-secondary"
              >
                No Data
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { entriesApi } from "@/api/entries";
import { Line, Doughnut } from "vue-chartjs";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
);

const router = useRouter();
const entries = ref([]);
const loading = ref(true);
const currentDate = ref("");

const todayEntries = computed(() => {
  const today = new Date().toISOString().split("T")[0];
  return entries.value.filter((entry) => entry.date === today).length;
});

const moodEntries = computed(() => {
  return entries.value.filter((entry) => entry.mood && entry.mood !== "")
    .length;
});

const weeklyData = computed(() => {
  const last7Days = [];
  const counts = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    const dayName = date.toLocaleDateString("zh-CN", { weekday: "short" });

    last7Days.push(dayName);
    const count = entries.value.filter(
      (entry) => entry.date === dateStr,
    ).length;
    counts.push(count);
  }

  return {
    labels: last7Days,
    datasets: [
      {
        label: "Entries",
        data: counts,
        borderColor: "#8FAADC",
        backgroundColor: "rgba(143, 170, 220, 0.1)",
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: "#8FAADC",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };
});

const moodData = computed(() => {
  const moodCounts = {};
  const moodLabels = {
    happy: "Happy",
    calm: "Calm",
    sad: "Sad",
    excited: "Excited",
    tired: "Tired",
    neutral: "Neutral",
  };

  entries.value.forEach((entry) => {
    if (entry.mood && entry.mood !== "") {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    }
  });

  const labels = Object.keys(moodCounts).map(
    (mood) => moodLabels[mood] || mood,
  );
  const data = Object.values(moodCounts);

  const colors = {
    happy: "#8FAADC",
    calm: "#F1D58A",
    sad: "#8B8B8B",
    excited: "#F1D58A",
    tired: "#B8B8B8",
    neutral: "#8FAADC",
  };

  return {
    labels,
    datasets: [
      {
        data,
        backgroundColor: Object.keys(moodCounts).map(
          (mood) => colors[mood] || "#8FAADC",
        ),
        borderWidth: 0,
      },
    ],
  };
});

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: {
    duration: 1000,
    easing: "easeInOutQuart",
  },
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      padding: 12,
      titleFont: {
        size: 14,
      },
      bodyFont: {
        size: 13,
      },
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      ticks: {
        color: "#8B8B8B",
        font: {
          size: 12,
        },
      },
    },
    y: {
      beginAtZero: true,
      grid: {
        color: "#E8E8E8",
      },
      ticks: {
        color: "#8B8B8B",
        font: {
          size: 12,
        },
        stepSize: 1,
      },
    },
  },
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: {
    duration: 1000,
    easing: "easeInOutQuart",
  },
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        padding: 16,
        color: "#2E2E2E",
        font: {
          size: 13,
        },
        usePointStyle: true,
        pointStyle: "circle",
      },
    },
    tooltip: {
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      padding: 12,
      titleFont: {
        size: 14,
      },
      bodyFont: {
        size: 13,
      },
      cornerRadius: 8,
    },
  },
  cutout: "65%",
};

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
  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  };
  currentDate.value = now.toLocaleDateString("zh-CN", options);
};

const goToEditor = () => {
  router.push("/editor");
};
</script>
