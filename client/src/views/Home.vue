<template>
  <div class="home-view">
    <div class="max-w-7xl mx-auto">
      <header class="mb-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-welcome font-semibold text-text-main mb-1">
              Hello,<span class="italic">HHGZ!</span>
            </h1>
            <p class="text-caption text-text-secondary">
              What would you like to record today ?
              <!-- {{ currentDate }} -->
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
        <div class="grid grid-cols-1 md:grid-cols-6 gap-4 mb-4">
          <div class="finance-card p-3">
            <div class="flex items-center justify-between mb-6">
              <div
                class="w-9 h-9 rounded-xl bg-primary-blue/10 flex items-center justify-center"
              >
                <svg
                  class="w-4 h-4 text-primary-blue"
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
            <div class="flex items-baseline justify-between">
              <div class="flex items-baseline gap-2">
                <div class="finance-stat-number text-xl">
                  {{ entries.length }}
                </div>
                <div class="finance-stat-label">Entries</div>
              </div>
              <div class="text-3xl animate-cute-wiggle">🎭</div>
            </div>
          </div>

          <div class="finance-card p-3">
            <div class="flex items-center justify-between mb-6">
              <div
                class="w-9 h-9 rounded-xl bg-accent-yellow/20 flex items-center justify-center"
              >
                <svg
                  class="w-4 h-4 text-accent-yellow"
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
            <div class="flex items-baseline justify-between">
              <div class="flex items-baseline gap-2">
                <div class="finance-stat-number text-xl">
                  {{ todayEntries }}
                </div>
                <div class="finance-stat-label">Entries</div>
              </div>
              <div class="text-3xl animate-cute-heartbeat">🌟</div>
            </div>
          </div>

          <div class="finance-card p-3">
            <div class="flex items-center justify-between mb-6">
              <div
                class="w-9 h-9 rounded-xl bg-primary-blue/10 flex items-center justify-center"
              >
                <svg
                  class="w-4 h-4 text-primary-blue"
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
            <div class="flex items-baseline justify-between">
              <div class="flex items-baseline gap-2">
                <div class="finance-stat-number text-xl">
                  {{ moodEntries }}
                </div>
                <div class="finance-stat-label">Entries</div>
              </div>
              <div class="flex items-baseline gap-2">
                <div class="finance-stat-number text-xl">
                  {{ tiredEntries }}
                </div>
                <span class="text-caption text-text-secondary">Tired</span>
              </div>
            </div>
          </div>

          <div class="finance-card p-3 md:col-span-3">
            <div class="h-full" ref="calendarChart"></div>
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
            <div class="h-64" ref="weeklyChart"></div>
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
            <div class="h-64" ref="moodChart"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, nextTick } from "vue";
import { useRouter } from "vue-router";
import { entriesApi } from "@/api/entries";
import * as echarts from "echarts";

const router = useRouter();
const entries = ref([]);
const loading = ref(true);
const currentDate = ref("");
const weeklyChart = ref(null);
const moodChart = ref(null);
const calendarChart = ref(null);

const todayEntries = computed(() => {
  const today = new Date().toISOString().split("T")[0];
  return entries.value.filter((entry) => entry.date === today).length;
});

const moodEntries = computed(() => {
  return entries.value.filter((entry) => entry.mood && entry.mood !== "")
    .length;
});

const tiredEntries = computed(() => {
  return entries.value.filter((entry) => entry.mood === "tired").length;
});

const weeklyData = computed(() => {
  const last7Days = [];
  const counts = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    const dayName = date.toLocaleDateString("en-US", { weekday: "short" });

    last7Days.push(dayName);
    const count = entries.value.filter(
      (entry) => entry.date === dateStr,
    ).length;
    counts.push(count);
  }

  return {
    labels: last7Days,
    data: counts,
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
    data,
    colors: Object.keys(moodCounts).map((mood) => colors[mood] || "#8FAADC"),
  };
});

const initWeeklyChart = () => {
  console.log("initWeeklyChart called", weeklyChart.value);
  if (weeklyChart.value) {
    const chart = echarts.init(weeklyChart.value);
    const option = {
      tooltip: {
        trigger: "axis",
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        padding: 10,
        textStyle: {
          color: "#fff",
          fontSize: 12,
        },
        extraCssText: "min-width: 80px;",
      },
      grid: {
        left: "3%",
        right: "4%",
        bottom: "3%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: weeklyData.value.labels,
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: "#8B8B8B",
          fontSize: 12,
        },
      },
      yAxis: {
        type: "value",
        minInterval: 1,
        splitLine: {
          lineStyle: {
            color: "#E8E8E8",
          },
        },
        axisLabel: {
          color: "#8B8B8B",
          fontSize: 12,
        },
      },
      series: [
        {
          name: "Entries",
          type: "line",
          data: weeklyData.value.data,
          smooth: true,
          lineStyle: {
            color: "#8FAADC",
            width: 2,
          },
          areaStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: "rgba(143, 170, 220, 0.3)" },
                { offset: 1, color: "rgba(143, 170, 220, 0.05)" },
              ],
            },
          },
          itemStyle: {
            color: "#8FAADC",
            borderColor: "#fff",
            borderWidth: 2,
          },
        },
      ],
    };
    chart.setOption(option);
    window.addEventListener("resize", () => chart.resize());
  }
};

const initMoodChart = () => {
  console.log("initMoodChart called", moodChart.value);
  if (moodChart.value) {
    const chart = echarts.init(moodChart.value);
    const option = {
      tooltip: {
        trigger: "item",
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        padding: 10,
        textStyle: {
          color: "#fff",
          fontSize: 12,
        },
        extraCssText: "min-width: 80px;",
        position: (point, params, dom, rect, size) => {
          const x = point[0];
          const y = point[1];
          const centerX = size.viewSize[0] / 2;
          const centerY = size.viewSize[1] / 2;
          const boxWidth = size.contentSize[0];
          const boxHeight = size.contentSize[1];
          const offset = 15;

          let posX, posY;

          if (x < centerX) {
            posX = x - boxWidth - offset;
          } else {
            posX = x + offset;
          }

          if (y < centerY) {
            posY = y - boxHeight - offset;
          } else {
            posY = y + offset;
          }

          return [posX, posY];
        },
      },
      legend: {
        top: "1%",
        left: "center",
      },
      series: [
        {
          name: "Mood Distribution",
          type: "pie",
          radius: ["30%", "70%"],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: "#fff",
            borderWidth: 6,
          },
          label: {
            show: false,
            position: "center",
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 40,
              fontWeight: "bold",
            },
          },
          labelLine: {
            show: false,
          },
          data: moodData.value.labels.map((label, index) => ({
            value: moodData.value.data[index],
            name: label,
            itemStyle: {
              color: moodData.value.colors[index],
            },
          })),
        },
      ],
    };
    chart.setOption(option);
    window.addEventListener("resize", () => chart.resize());
  }
};

const initCalendarChart = () => {
  if (calendarChart.value) {
    const chart = echarts.init(calendarChart.value);

    const year = new Date().getFullYear();
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);

    const data = [];
    const dateCounts = {};

    entries.value.forEach((entry) => {
      if (entry.date) {
        dateCounts[entry.date] = (dateCounts[entry.date] || 0) + 1;
      }
    });

    for (
      let d = new Date(startDate);
      d <= endDate;
      d.setDate(d.getDate() + 1)
    ) {
      const dateStr = d.toISOString().split("T")[0];
      const randomValue = Math.floor(Math.random() * 10);
      // data.push([dateStr, dateCounts[dateStr] || 0]);
      data.push([dateStr, randomValue]);
    }

    const option = {
      visualMap: {
        show: false,
        min: 0,
        max: Math.max(...data.map((item) => item[1]), 1),
        inRange: {
          color: ["#F5F6F4", "#8FAADC"],
        },
      },
      calendar: {
        range: year,
        cellSize: ["auto", "auto"],
        left: "center",
        right: "auto",
        top: 15,
        bottom: 0,
        itemStyle: {
          borderWidth: 1,
          borderColor: "#E8E8E8",
        },
        yearLabel: { show: false },
        monthLabel: {
          nameMap: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ],
          fontSize: 8,
          color: "#8B8B8B",
          margin: 5,
          position: "start",
        },
        dayLabel: {
          show: false,
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: "#E8E8E8",
            width: 1,
          },
        },
      },
      series: {
        type: "heatmap",
        coordinateSystem: "calendar",
        data: data,
      },
    };

    chart.setOption(option);
    window.addEventListener("resize", () => chart.resize());
  }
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
    await nextTick();
    setTimeout(() => {
      initWeeklyChart();
      initMoodChart();
      initCalendarChart();
    }, 100);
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
