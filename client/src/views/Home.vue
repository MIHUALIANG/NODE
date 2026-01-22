<template>
  <div class="home-view">
    <div class="max-w-7xl mx-auto">
      <header class="mb-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-welcome font-semibold text-text-main mb-1">
              Hello,<span class="italic">{{ currentUser }}!</span>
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
        class="flex flex-col items-center justify-center py-20 min-h-[400px]"
      >
        <svg class="pl" width="240" height="240" viewBox="0 0 240 240">
          <circle
            class="pl__ring pl__ring--a"
            cx="120"
            cy="120"
            r="105"
            fill="none"
            stroke="#000"
            stroke-width="20"
            stroke-dasharray="0 660"
            stroke-dashoffset="-330"
            stroke-linecap="round"
          ></circle>
          <circle
            class="pl__ring pl__ring--b"
            cx="120"
            cy="120"
            r="35"
            fill="none"
            stroke="#000"
            stroke-width="20"
            stroke-dasharray="0 220"
            stroke-dashoffset="-110"
            stroke-linecap="round"
          ></circle>
          <circle
            class="pl__ring pl__ring--c"
            cx="85"
            cy="120"
            r="70"
            fill="none"
            stroke="#000"
            stroke-width="20"
            stroke-dasharray="0 440"
            stroke-linecap="round"
          ></circle>
          <circle
            class="pl__ring pl__ring--d"
            cx="155"
            cy="120"
            r="70"
            fill="none"
            stroke="#000"
            stroke-width="20"
            stroke-dasharray="0 440"
            stroke-linecap="round"
          ></circle>
        </svg>
        <div class="text-text-secondary mt-4">Loading...</div>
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
          class="uiverse-button flex items-center gap-2"
          data-text="Create First Entry"
        >
          <span class="actual-text">&nbsp;Create First Entry&nbsp;</span>
          <span aria-hidden="true" class="hover-text"
            >&nbsp;Create First Entry&nbsp;</span
          >
        </button>
      </div>

      <div v-else class="animate-finance-fade-in">
        <div class="grid grid-cols-1 md:grid-cols-6 gap-4 mb-4">
          <div class="finance-card p-3">
            <div class="flex items-center justify-between mb-4">
              <span
                class="text-caption text-text-secondary"
                style="
                  font-family: inherit;
                  text-transform: uppercase;
                  font-weight: bold;
                "
                >Total Entries</span
              >
              <div class="flex items-center justify-center">
                <img src="/idea.gif" alt="idea" class="w-12 h-12" />
              </div>
            </div>
            <div class="flex items-baseline justify-between">
              <div class="flex items-baseline gap-2">
                <div class="finance-stat-number text-xl">
                  {{ entries.length }}
                </div>
                <div class="finance-stat-label" style="padding-left: 6px">
                  Entries
                </div>
              </div>
            </div>
          </div>

          <div class="finance-card p-3">
            <div class="flex items-center justify-between mb-4">
              <span
                class="text-caption text-text-secondary"
                style="
                  font-family: inherit;
                  text-transform: uppercase;
                  font-weight: bold;
                  line-height: 48px;
                "
                >Today's Entries</span
              >
              <!-- <div class="flex items-center justify-center">
                <img
                  src="/appointment.gif"
                  alt="appointment"
                  class="w-12 h-12"
                />
              </div> -->
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-baseline gap-2">
                <div class="finance-stat-number text-xl">
                  {{ todayEntries }}
                </div>
                <div class="finance-stat-label" style="padding-left: 6px">
                  Entries
                </div>
              </div>
              <div class="flex items-center justify-center">
                <img
                  src="/appointment.gif"
                  alt="appointment"
                  class="w-10 h-10"
                />
              </div>
            </div>
          </div>

          <div class="finance-card p-3">
            <div class="flex items-center justify-between mb-0">
              <span
                class="text-caption text-text-secondary"
                style="
                  font-family: inherit;
                  text-transform: uppercase;
                  font-weight: bold;
                  line-height: 3rem;
                "
                >Sad Ratio</span
              >
              <span
                class="text-caption"
                style="
                  font-weight: bold;
                  color: #8faadc;
                  font-family: inherit;
                  font-size: 24px;
                "
              >
                {{
                  entries.length > 0
                    ? Math.round((sadEntries / entries.length) * 100)
                    : 0
                }}%
              </span>
            </div>
            <div class="mt-0 mb-2">
              <div class="relative bg-gray-200 rounded-full h-2">
                <div
                  class="absolute top-0 left-0 h-2 rounded-full transition-all duration-500"
                  :style="{
                    width:
                      entries.length > 0
                        ? `${Math.round((sadEntries / entries.length) * 100)}%`
                        : '0%',
                    backgroundColor: '#8faadc',
                  }"
                ></div>
              </div>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-baseline gap-2">
                <div class="finance-stat-number text-xl">
                  {{ sadEntries }}
                </div>
                <div class="finance-stat-label" style="padding-left: 6px">
                  Sad / Total
                </div>
              </div>
            </div>
          </div>

          <div class="finance-card p-3 md:col-span-3">
            <div class="h-full" ref="calendarChart"></div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-10 gap-2 mb-6">
          <div class="finance-card p-6 md:col-span-3">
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

          <div class="md:col-span-4">
            <div class="container">
              <div data-text="EVA-CX" style="--r: -15" class="glass">
                <img src="/eva-cx.jpg" alt="EVA-CX" class="glass-image" />
              </div>
              <div data-text="EVA" style="--r: 5" class="glass">
                <img src="/eva.jpg" alt="EVA" class="glass-image" />
              </div>
              <div data-text="EVA-ZS" style="--r: 25" class="glass">
                <img src="/eva-zs.jpg" alt="EVA-ZS" class="glass-image" />
              </div>
            </div>
            <div
              class="h-24 flex items-center justify-center mt-0"
              ref="lottieContainer"
            ></div>
          </div>

          <div class="finance-card p-6 md:col-span-3">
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
import { entriesApi, getCurrentUser } from "@/api/entries";
import * as echarts from "echarts";
import lottie from "lottie-web";

const router = useRouter();
const entries = ref([]);
const loading = ref(true);
const currentDate = ref("");
const weeklyChart = ref(null);
const moodChart = ref(null);
const calendarChart = ref(null);
const lottieContainer = ref(null);

const currentUser = computed(() => {
  const user = getCurrentUser();
  return user ? user.username.toUpperCase() : "GUEST";
});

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

const sadEntries = computed(() => {
  return entries.value.filter((entry) => entry.mood === "sad").length;
});

const weeklyData = computed(() => {
  // ===== 数据源切换 =====
  // 设置为 true 使用随机数据，false 使用实际数据
  const USE_RANDOM_DATA = true;
  // ===================

  if (USE_RANDOM_DATA) {
    const last7Days = [];
    const randomCounts = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
      last7Days.push(dayName);
      randomCounts.push(Math.floor(Math.random() * 10) + 1);
    }

    return {
      labels: last7Days,
      data: randomCounts,
    };
  }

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
  // ===== 数据源切换 =====
  // 设置为 true 使用随机数据，false 使用实际数据
  const USE_RANDOM_DATA = true;
  // ===================

  if (USE_RANDOM_DATA) {
    const moodLabels = {
      happy: "Happy",
      calm: "Calm",
      sad: "Sad",
      tired: "Tired",
      neutral: "Neutral",
    };

    const randomMoods = ["happy", "calm", "sad", "tired", "neutral"];
    const selectedMoods = randomMoods.slice(
      0,
      Math.floor(Math.random() * 3) + 2,
    );

    const labels = selectedMoods.map((mood) => moodLabels[mood]);
    const data = selectedMoods.map(() => Math.floor(Math.random() * 10) + 1);

    const colors = {
      happy: "#8FAADC",
      calm: "#F1D58A",
      sad: "#8B8B8B",
      tired: "#4ECDC4",
      neutral: "#95E1D3",
    };

    return {
      labels,
      data,
      colors: selectedMoods.map((mood) => colors[mood]),
    };
  }

  const moodCounts = {};
  const moodLabels = {
    happy: "Happy",
    calm: "Calm",
    sad: "Sad",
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
    tired: "#4ECDC4",
    neutral: "#95E1D3",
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
        top: "10%",
        bottom: "5%",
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
        top: "0%",
        left: "center",
        textStyle: {
          fontSize: 10,
          color: "#2E2E2E",
          fontWeight: "normal",
        },
        itemGap: 10,
        itemWidth: 12,
        itemHeight: 12,
      },
      series: [
        {
          name: "Mood Distribution",
          type: "pie",
          radius: ["30%", "70%"],
          center: ["50%", "60%"],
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

    // ===== 数据源切换 =====
    // 设置为 true 使用随机数据，false 使用实际数据
    const USE_RANDOM_DATA = true;
    // ===================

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
      if (USE_RANDOM_DATA) {
        const randomValue = Math.floor(Math.random() * 10);
        data.push([dateStr, randomValue]);
      } else {
        data.push([dateStr, dateCounts[dateStr] || 0]);
      }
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
  await nextTick();
  initLottieAnimation();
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

const initLottieAnimation = async () => {
  if (lottieContainer.value) {
    const animation = lottie.loadAnimation({
      container: lottieContainer.value,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: "/Send animation.json",
      width: 150,
      height: 80,
    });
  }
};
</script>

<style scoped>
.container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 70%;
  width: 100%;
  overflow: hidden;
  margin-top: -30px;
}

.container .glass {
  position: relative;
  width: 130px;
  height: 160px;
  background: linear-gradient(#fff2, transparent);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 15px 15px rgba(0, 0, 0, 0.25);
  display: flex;
  justify-content: center;
  align-items: center;
  transition: 0.5s;
  border-radius: 10px;
  margin: 0 -30px;
  backdrop-filter: blur(10px);
  transform: rotate(calc(var(--r) * 1deg));
}

.container:hover .glass {
  transform: rotate(0deg);
  margin: 0 5px;
}

.container .glass::before {
  content: attr(data-text);
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 40px;
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
}

.container .glass svg {
  font-size: 2.5em;
  fill: #fff;
}

.container .glass img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}
</style>

<style>
.uiverse-button {
  margin: 0;
  height: auto;
  background: transparent;
  padding: 0;
  border: none;
  cursor: pointer;
  text-decoration: none;
  font-size: 1.5em;
  font-family: "Arial";
  position: relative;
  text-transform: uppercase;
  color: transparent;
  -webkit-text-stroke: 0.5px rgba(142, 136, 136, 0.6);
  letter-spacing: 1px;
  min-width: 200px;
  white-space: nowrap;
}

.uiverse-button .actual-text {
  color: transparent;
}

.uiverse-button .hover-text {
  position: absolute;
  box-sizing: border-box;
  content: attr(data-text);
  color: #37ff8b;
  width: 0%;
  inset: 0;
  border-right: 6px solid #37ff8b;
  overflow: hidden;
  transition: 0.5s;
  -webkit-text-stroke: 0.5px #37ff8b;
  white-space: nowrap;
}

.uiverse-button:hover .hover-text {
  width: 100%;
  filter: drop-shadow(0 0 23px #37ff8b);
}

.pl {
  width: 6em;
  height: 6em;
}

.pl__ring {
  animation: ringA 2s linear infinite;
}

.pl__ring--a {
  stroke: #f42f25;
}

.pl__ring--b {
  animation-name: ringB;
  stroke: #f49725;
}

.pl__ring--c {
  animation-name: ringC;
  stroke: #255ff4;
}

.pl__ring--d {
  animation-name: ringD;
  stroke: #f42582;
}

@keyframes ringA {
  from,
  4% {
    stroke-dasharray: 0 660;
    stroke-width: 20;
    stroke-dashoffset: -330;
  }

  12% {
    stroke-dasharray: 60 600;
    stroke-width: 30;
    stroke-dashoffset: -335;
  }

  100% {
    stroke-dasharray: 60 600;
    stroke-width: 0;
    stroke-dashoffset: -124;
  }
}

@keyframes ringB {
  from,
  4% {
    stroke-dasharray: 0 220;
    stroke-width: 20;
    stroke-dashoffset: -110;
  }

  12% {
    stroke-dasharray: 20 200;
    stroke-width: 30;
    stroke-dashoffset: -115;
  }

  100% {
    stroke-dasharray: 20 200;
    stroke-width: 0;
    stroke-dashoffset: -229;
  }
}

@keyframes ringC {
  from,
  4% {
    stroke-dasharray: 0 440;
    stroke-width: 20;
    stroke-dashoffset: -220;
  }

  12% {
    stroke-dasharray: 40 400;
    stroke-width: 30;
    stroke-dashoffset: -225;
  }

  100% {
    stroke-dasharray: 40 400;
    stroke-width: 0;
    stroke-dashoffset: -459;
  }
}

@keyframes ringD {
  from,
  4% {
    stroke-dasharray: 0 440;
    stroke-width: 20;
    stroke-dashoffset: -220;
  }

  12% {
    stroke-dasharray: 40 400;
    stroke-width: 30;
    stroke-dashoffset: -225;
  }

  100% {
    stroke-dasharray: 40 400;
    stroke-width: 0;
    stroke-dashoffset: -459;
  }
}
</style>
