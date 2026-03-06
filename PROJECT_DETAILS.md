# Dark Diary - 项目详细说明文档

## 项目概述

Dark Diary 是一个基于前后端分离架构的本地个人记录系统，采用暗色主题设计，专注于提供简洁、高效的日记记录体验。项目不依赖传统数据库，而是使用 JSON 文件进行轻量级数据存储，便于数据迁移和备份。

### 核心特性

- **无数据库依赖**：所有数据以 JSON 文件形式存储，易于迁移和备份
- **暗色主题 UI**：护眼的暗色调界面，适合长期使用
- **前后端分离**：Vue 3 + Express 架构，代码清晰易维护
- **多用户系统**：支持用户注册、登录，数据完全隔离
- **图片支持**：支持上传和管理图片
- **心情记录**：记录每条记录的心情状态
- **数据可视化**：提供心情统计、趋势分析等图表展示
- **编辑功能**：支持对已有记录进行编辑修改
- **本地运行**：完全在本地运行，数据隐私安全

---

## 技术栈详解

### 前端技术栈

#### 1. Vue 3

**版本**：^3.4.0

**核心特性**：

- Composition API：使用 `setup()` 语法糖和响应式 API
- 响应式数据绑定：`ref()`、`reactive()` 实现数据响应式
- 生命周期钩子：`onMounted()`、`onUnmounted()` 等
- 组件化开发：单文件组件（SFC）模式

**在项目中的应用**：

```javascript
import { ref, onMounted, computed } from "vue";

const entries = ref([]);
const loading = ref(true);
const isEditMode = computed(() => !!route.params.id);

onMounted(async () => {
  await loadEntries();
});
```

#### 2. Vite

**版本**：^5.0.0

**核心特性**：

- 快速冷启动：基于 ESM 的极速启动
- HMR（热模块替换）：开发时无需刷新页面
- 优化的生产构建：基于 Rollup 的高效打包
- 原生 ESM 支持：无需额外配置

**在项目中的应用**：

```bash
npm run dev    # 启动开发服务器（端口 5173）
npm run build  # 构建生产版本
npm run preview  # 预览生产构建
```

#### 3. Vue Router 4

**版本**：^4.2.5

**核心特性**：

- 动态路由：支持路由参数（如 `/detail/:id`）
- 路由守卫：`beforeEach`、`beforeEnter` 等
- 编程式导航：`router.push()`、`router.replace()`
- 嵌套路由：支持多层级路由结构

**在项目中的应用**：

```javascript
const routes = [
  { path: "/", component: Home, meta: { requiresAuth: true } },
  { path: "/records", component: Records, meta: { requiresAuth: true } },
  { path: "/detail/:id", component: Detail, meta: { requiresAuth: true } },
  { path: "/editor", component: Editor, meta: { requiresAuth: true } },
  { path: "/editor/:id", component: Editor, meta: { requiresAuth: true } },
  { path: "/login", component: Login },
];

router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  if (to.meta.requiresAuth && !isLoggedIn) {
    next("/login");
  } else {
    next();
  }
});
```

#### 4. Axios

**版本**：^1.6.0

**核心特性**：

- Promise 支持：基于 Promise 的 HTTP 客户端
- 请求/响应拦截：统一处理请求和响应
- 请求取消：支持取消正在进行的请求
- 自动转换 JSON：自动将响应转换为 JSON

**在项目中的应用**：

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const user = getCurrentUser();
  if (user) {
    config.params = { ...config.params, userId: user.id };
  }
  return config;
});

export const entriesApi = {
  getAll() {
    return api.get("/entries");
  },
  getById(id) {
    return api.get(`/entries/${id}`);
  },
  create(data) {
    return api.post("/entries", data);
  },
  update(id, data) {
    return api.put(`/entries/${id}`, data);
  },
  delete(id) {
    const user = getCurrentUser();
    return api.delete(`/entries/${id}`, { params: { userId: user.id } });
  },
};
```

#### 5. Tailwind CSS

**版本**：^3.4.0

**核心特性**：

- 实用优先：提供大量实用类
- 响应式设计：支持 `sm:`、`md:`、`lg:` 等断点
- 暗色模式：支持暗色主题
- JIT（即时编译）：按需生成 CSS

**在项目中的应用**：

```vue
<template>
  <div class="max-w-5xl mx-auto">
    <header class="mb-6">
      <div class="flex items-center justify-between">
        <h1 class="text-welcome font-semibold text-text-main">
          Hello, <span class="italic">{{ currentUser }}!</span>
        </h1>
      </div>
    </header>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div class="finance-card p-6">
        <h3 class="text-title font-semibold">Card Title</h3>
      </div>
    </div>
  </div>
</template>
```

#### 6. Element Plus

**版本**：^2.13.1

**核心特性**：

- Vue 3 组件库：提供丰富的 UI 组件
- TypeScript 支持：完整的类型定义
- 主题定制：支持自定义主题
- 国际化：支持多语言

**在项目中的应用**：

```vue
<template>
  <div class="space-y-2">
    <label class="block text-caption text-text-secondary font-medium">
      Date
    </label>
    <el-date-picker
      v-model="formData.date"
      type="date"
      format="YYYY-MM-DD"
      value-format="YYYY-MM-DD"
      placeholder="Select date"
      class="custom-date-picker"
      size="default"
      :clearable="false"
    />
  </div>
  <div class="space-y-2">
    <label class="block text-caption text-text-secondary font-medium">
      Type
    </label>
    <el-select v-model="formData.type" class="custom-select" size="large">
      <el-option value="note" label="Note" />
      <el-option value="thought" label="Thought" />
      <el-option value="mood" label="Mood" />
      <el-option value="idea" label="Idea" />
    </el-select>
  </div>
</template>
```

#### 7. Chart.js

**版本**：^4.5.1

**核心特性**：

- 灵活的图表库：支持多种图表类型
- 响应式设计：自动适应容器大小
- 动画效果：平滑的过渡动画
- 插件系统：支持自定义插件

**在项目中的应用**：

```javascript
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

const moodChart = ref(null);

const initMoodChart = () => {
  const ctx = moodChart.value.getContext("2d");
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Happy", "Calm", "Sad", "Excited", "Tired"],
      datasets: [
        {
          data: [
            happyEntries,
            calmEntries,
            sadEntries,
            excitedEntries,
            tiredEntries,
          ],
          backgroundColor: [
            "#4ade80",
            "#4a90e2",
            "#ff6b6b",
            "#ffd93d",
            "#a0aec0",
          ],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: "#9ca3af",
            padding: 20,
            font: { size: 12 },
          },
        },
      },
    },
  });
};
```

#### 8. ECharts

**版本**：^6.0.0

**核心特性**：

- 百度开源：功能强大的可视化库
- 丰富的图表类型：支持折线图、柱状图、饼图、热力图等
- 交互功能：支持缩放、平移、提示框等
- 主题支持：内置多种主题

**在项目中的应用**：

```javascript
import * as echarts from "echarts";

const weeklyChart = ref(null);
const calendarChart = ref(null);

const initWeeklyChart = () => {
  const chart = echarts.init(weeklyChart.value);
  const option = {
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "cross" },
    },
    xAxis: {
      type: "category",
      data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      axisLine: { lineStyle: { color: "#374151" } },
      axisLabel: { color: "#9ca3af" },
    },
    yAxis: {
      type: "value",
      axisLine: { lineStyle: { color: "#374151" } },
      axisLabel: { color: "#9ca3af" },
      splitLine: { lineStyle: { color: "#374151" } },
    },
    series: [
      {
        data: [3, 5, 2, 8, 4, 6, 7],
        type: "line",
        smooth: true,
        itemStyle: { color: "#2d7cf0" },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: "rgba(45, 124, 240, 0.3)" },
            { offset: 1, color: "rgba(45, 124, 240, 0.05)" },
          ]),
        },
      },
    ],
  };
  chart.setOption(option);
};

const initCalendarChart = () => {
  const chart = echarts.init(calendarChart.value);
  const option = {
    tooltip: {
      position: "top",
      formatter: function (params) {
        return (
          params.value[0].data[0] + ": " + params.value[0].data[1] + " entries"
        );
      },
    },
    visualMap: {
      min: 0,
      max: 10,
      calculable: true,
      orient: "horizontal",
      left: "center",
      bottom: "15%",
      inRange: {
        color: ["#50a3ba", "#eac736", "#d94e5d"],
      },
      textStyle: { color: "#fff" },
    },
    calendar: {
      top: 80,
      left: 30,
      right: 30,
      cellSize: ["auto", 13],
      range: "2026",
      itemStyle: {
        borderWidth: 0.5,
        borderColor: "#374151",
      },
      yearLabel: { show: false },
      monthLabel: {
        nameMap: "en",
        color: "#9ca3af",
      },
      dayLabel: {
        firstDay: 1,
        nameMap: "en",
        color: "#9ca3af",
      },
    },
    series: [
      {
        type: "heatmap",
        coordinateSystem: "calendar",
        data: calendarData,
      },
    ],
  };
  chart.setOption(option);
};
```

#### 9. Lottie-web

**版本**：^5.13.0

**核心特性**：

- 动画库：支持 After Effects 动画
- 轻量级：优化的文件大小
- 高性能：基于 Canvas 和 SVG
- 易于集成：简单的 API

**在项目中的应用**：

```javascript
import lottie from "lottie-web";

const confettiContainer = ref(null);
const showConfetti = ref(false);

const playConfetti = () => {
  showConfetti.value = true;
  nextTick(() => {
    if (confettiContainer.value) {
      const animation = lottie.loadAnimation({
        container: confettiContainer.value,
        renderer: "svg",
        loop: false,
        autoplay: true,
        path: "/Confetti.json",
      });
      animation.addEventListener("complete", () => {
        animation.destroy();
        setTimeout(() => {
          showConfetti.value = false;
        }, 500);
      });
    }
  });
};
```

#### 10. Vue Chart.js

**版本**：^5.3.3

**核心特性**：

- Chart.js 的 Vue 封装：提供 Vue 组件
- 响应式更新：自动响应数据变化
- 类型安全：完整的 TypeScript 支持

**在项目中的应用**：

```vue
<template>
  <div class="h-64">
    <Doughnut :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup>
import { Doughnut } from "vue-chartjs";

const chartData = {
  labels: ["Happy", "Calm", "Sad", "Excited", "Tired"],
  datasets: [
    {
      data: [
        happyEntries.value,
        calmEntries.value,
        sadEntries.value,
        excitedEntries.value,
        tiredEntries.value,
      ],
      backgroundColor: ["#4ade80", "#4a90e2", "#ff6b6b", "#ffd93d", "#a0aec0"],
      borderWidth: 0,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        color: "#9ca3af",
        padding: 20,
        font: { size: 12 },
      },
    },
  },
};
</script>
```

---

### 后端技术栈

#### 1. Node.js

**版本**：18.x 或更高

**核心特性**：

- JavaScript 运行时：让 JavaScript 在服务器端运行
- 事件驱动架构：基于事件循环的非阻塞 I/O 模型
- 跨平台：支持 Windows、macOS、Linux
- V8 引擎：使用 Google V8 引擎执行 JavaScript 代码
- 丰富的内置模块：`fs`、`http`、`path`、`crypto` 等

**在项目中的应用**：

```javascript
const fs = require("fs");
const path = require("path");

// 文件系统操作
const readFile = (filePath) => {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) reject(err);
      else resolve(JSON.parse(data || "null"));
    });
  });
};

const writeFile = (filePath, data) => {
  return new Promise((resolve, reject) => {
    fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8", (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};

const deleteFile = (filePath) => {
  return new Promise((resolve, reject) => {
    fs.unlink(filePath, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};
```

#### 2. Express

**版本**：^4.18.2

**核心特性**：

- Web 应用框架：简化 Web 应用开发
- 路由系统：支持多种路由方式
- 中间件机制：链式处理请求
- 请求/响应对象增强：提供更便捷的 API
- 模板引擎支持：支持多种模板引擎
- 静态文件服务：轻松提供静态资源

**在项目中的应用**：

```javascript
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// 中间件
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// 静态文件服务
app.use("/images", express.static(path.join(__dirname, "images")));

// 路由
const entriesRouter = require("./routes/entries");
const uploadRouter = require("./routes/upload");
const usersRouter = require("./routes/users");

app.use("/entries", entriesRouter);
app.use("/upload", uploadRouter);
app.use("/users", usersRouter);

// 启动服务器
const PORT = config.port || 3000;
app.listen(PORT, () => {
  console.log(`Dark Diary Server is running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}`);
});
```

#### 3. CORS

**版本**：^2.8.5

**核心特性**：

- 跨域资源共享：允许跨域请求
- 灵活配置：支持多种配置选项
- 安全控制：支持白名单、HTTP 方法限制

**在项目中的应用**：

```javascript
const cors = require("cors");

app.use(
  cors({
    origin: "*", // 允许所有来源
    methods: ["GET", "POST", "PUT", "DELETE"], // 允许的 HTTP 方法
    allowedHeaders: ["Content-Type", "Authorization"], // 允许的请求头
  }),
);
```

#### 4. Multer

**版本**：^1.4.5-lts.1

**核心特性**：

- 文件上传中间件：处理 `multipart/form-data`
- 内存存储：支持存储在内存中
- 磁盘存储：支持存储到磁盘
- 文件过滤：支持文件类型过滤
- 文件大小限制：支持限制上传文件大小

**在项目中的应用**：

```javascript
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const userId = req.headers["user-id"];
    const userDir = path.join(__dirname, "images", userId);
    if (!fs.existsSync(userDir)) {
      fs.mkdirSync(userDir, { recursive: true });
    }
    cb(null, userDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB 限制
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(
      path.extname(file.originalname).toLowerCase(),
    );
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"));
    }
  },
});

router.post("/", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }
  res.json({
    path: `${req.headers["user-id"]}/${req.file.filename}`,
  });
});
```

---

### 数据存储

#### JSON 文件存储

**核心特性**：

- 轻量级：无需数据库服务器
- 易于迁移：直接复制文件即可
- 易于备份：简单的文件备份
- 人类可读：JSON 格式易于理解

**在项目中的应用**：

**用户数据结构**：

```json
{
  "id": "user123",
  "username": "hhgz",
  "password": "hashed_password_here",
  "createdAt": "2026-01-18T10:30:00Z"
}
```

**记录数据结构**：

```json
{
  "id": "20260118-001",
  "userId": "user123",
  "date": "2026-01-18",
  "type": "thought",
  "title": "凌晨的想法",
  "content": "有些想法不适合发出来，但值得被记住。",
  "images": ["2026/img_001.png", "2026/img_002.png"],
  "mood": "calm",
  "created_at": "2026-01-18T01:23:45Z",
  "updated_at": "2026-01-19T10:30:00Z"
}
```

**索引数据结构**：

```json
[
  {
    "id": "20260118-001",
    "userId": "user123",
    "date": "2026-01-18",
    "title": "凌晨的想法",
    "type": "thought",
    "mood": "calm"
  },
  {
    "id": "20260118-002",
    "userId": "user123",
    "date": "2026-01-19",
    "title": "新的一天",
    "type": "note",
    "mood": "happy"
  }
]
```

---

## 项目结构详解

```
NODE/
├── server/                          # 后端服务目录
│   ├── app.js                       # Express 应用入口
│   ├── config.json                  # 后端配置文件
│   ├── package.json                 # 后端依赖配置
│   ├── routes/                     # 路由目录
│   │   ├── entries.js              # 记录相关 API 路由
│   │   │   ├── GET /entries       # 获取记录列表
│   │   │   ├── GET /entries/:id   # 获取记录详情
│   │   │   ├── POST /entries      # 创建新记录
│   │   │   ├── PUT /entries/:id   # 更新记录
│   │   │   └── DELETE /entries/:id # 删除记录
│   │   ├── upload.js               # 图片上传路由
│   │   │   └── POST /upload       # 上传图片
│   │   └── users.js               # 用户相关路由
│   │       ├── POST /users/register # 用户注册
│   │       └── POST /users/login    # 用户登录
│   ├── utils/                      # 工具模块目录
│   │   ├── fileStore.js           # 文件存储工具类
│   │   │   ├── readFile()        # 读取文件
│   │   │   ├── writeFile()       # 写入文件
│   │   │   └── deleteFile()      # 删除文件
│   │   └── id.js                 # ID 生成工具
│   │       └── generateSimpleId() # 生成简单 ID
│   ├── data/                       # 数据存储目录
│   │   ├── {userId}/              # 用户数据目录（按用户隔离）
│   │   │   ├── entries/         # 记录文件目录
│   │   │   │   ├── {id}.json  # 单条记录文件
│   │   │   │   └── ...
│   │   │   └── index.json      # 记录索引文件
│   │   └── ...
│   ├── images/                     # 图片存储目录
│   │   ├── {userId}/              # 用户图片目录
│   │   │   ├── {filename}        # 上传的图片
│   │   │   └── ...
│   │   └── ...
│   └── users.json                  # 用户数据文件
└── client/                         # 前端应用目录
    ├── public/                      # 静态资源目录
    │   ├── Confetti.json           # 庆祝动画
    │   ├── Send animation.json    # 发送动画
    │   ├── appointment.gif         # 预约图标
    │   ├── eva-cx.jpg            # EVA CX 图片
    │   ├── eva-zs.jpg            # EVA ZS 图片
    │   ├── eva.jpg               # EVA 图片
    │   └── idea.gif              # 创意图标
    ├── src/                         # 源代码目录
    │   ├── views/                    # 页面组件目录
    │   │   ├── Home.vue            # 主页（数据统计）
    │   │   │   ├── 总记录数统计
    │   │   │   ├── 心情分布统计
    │   │   │   ├── 每周趋势分析
    │   │   │   └── 日历热力图
    │   │   ├── Records.vue         # 记录列表页
    │   │   │   ├── 记录卡片展示
    │   │   │   ├── 筛选和搜索
    │   │   │   └── 分页加载
    │   │   ├── Detail.vue          # 记录详情页
    │   │   │   ├── 记录详情展示
    │   │   │   ├── 图片展示
    │   │   │   ├── 编辑按钮
    │   │   │   └── 删除按钮
    │   │   ├── Editor.vue          # 编辑/新建页
    │   │   │   ├── 表单输入
    │   │   │   ├── 日期选择
    │   │   │   ├── 类型选择
    │   │   │   ├── 心情选择
    │   │   │   ├── 图片上传
    │   │   │   └── 保存/更新
    │   │   └── Login.vue           # 登录/注册页
    │   │       ├── 登录表单
    │   │       └── 注册表单
    │   ├── components/                # 可复用组件目录
    │   │   ├── EntryCard.vue       # 记录卡片组件
    │   │   │   ├── 记录信息展示
    │   │   │   ├── 心情标签
    │   │   │   └── 点击跳转
    │   │   ├── MoodSelector.vue    # 心情选择器组件
    │   │   │   ├── 5 种心情选项
    │   │   │   ├── 选中状态
    │   │   │   └── 图标展示
    │   │   └── MoodTag.vue        # 心情标签组件
    │   │       ├── 心情颜色
    │   │       ├── 心情图标
    │   │       └── 心情名称
    │   ├── api/                      # API 封装目录
    │   │   ├── entries.js          # 记录 API
    │   │   │   ├── getAll()      # 获取所有记录
    │   │   │   ├── getById()     # 获取单条记录
    │   │   │   ├── create()      # 创建记录
    │   │   │   ├── update()      # 更新记录
    │   │   │   └── delete()      # 删除记录
    │   │   └── users.js            # 用户 API
    │   │       ├── register()    # 用户注册
    │   │       └── login()       # 用户登录
    │   ├── router/                    # 路由配置目录
    │   │   └── index.js            # 路由配置
    │   │       ├── 路由定义
    │   │       ├── 路由守卫
    │   │       └── 导航控制
    │   ├── styles/                     # 样式文件目录
    │   │   └── main.css             # 全局样式
    │   │       ├── Tailwind 配置
    │   │       ├── 自定义样式
    │   │       └── 暗色主题
    │   ├── App.vue                     # 根组件
    │   │   ├── 路由视图
    │   │   ├── 侧边栏
    │   │   └── 全局状态
    │   └── main.js                     # 应用入口
    │       ├── Vue 应用创建
    │       ├── 路由注册
    │       └── 挂载到 DOM
    ├── index.html                   # HTML 模板
    ├── package.json                 # 前端依赖配置
    ├── vite.config.js              # Vite 配置
    ├── tailwind.config.js          # Tailwind 配置
    └── postcss.config.js           # PostCSS 配置
├── .gitignore                     # Git 忽略文件
│   ├── node_modules/              # 依赖目录
│   ├── dist/                     # 构建目录
│   ├── server/data/               # 后端数据目录
│   ├── server/images/             # 后端图片目录
│   └── server/users.json          # 用户数据文件
└── README.md                      # 项目说明文档
```

---

## API 接口详解

### 用户相关接口

#### 1. 用户注册

**接口**：`POST /users/register`

**请求参数**：

```json
{
  "username": "hhgz",
  "password": "password123"
}
```

**响应**：

```json
{
  "id": "user123",
  "username": "hhgz",
  "createdAt": "2026-01-18T10:30:00Z"
}
```

**错误响应**：

```json
{
  "error": "Username already exists"
}
```

#### 2. 用户登录

**接口**：`POST /users/login`

**请求参数**：

```json
{
  "username": "hhgz",
  "password": "password123"
}
```

**响应**：

```json
{
  "id": "user123",
  "username": "hhgz",
  "createdAt": "2026-01-18T10:30:00Z"
}
```

**错误响应**：

```json
{
  "error": "Invalid username or password"
}
```

### 记录相关接口

#### 1. 获取记录列表

**接口**：`GET /entries?userId={userId}`

**请求参数**：

- `userId`（必需）：用户 ID

**响应**：

```json
[
  {
    "id": "20260118-001",
    "userId": "user123",
    "date": "2026-01-18",
    "title": "凌晨的想法",
    "type": "thought",
    "mood": "calm"
  },
  {
    "id": "20260118-002",
    "userId": "user123",
    "date": "2026-01-19",
    "title": "新的一天",
    "type": "note",
    "mood": "happy"
  }
]
```

#### 2. 获取记录详情

**接口**：`GET /entries/:id?userId={userId}`

**请求参数**：

- `id`（路径参数）：记录 ID
- `userId`（查询参数）：用户 ID

**响应**：

```json
{
  "id": "20260118-001",
  "userId": "user123",
  "date": "2026-01-18",
  "type": "thought",
  "title": "凌晨的想法",
  "content": "有些想法不适合发出来，但值得被记住。",
  "images": ["2026/img_001.png", "2026/img_002.png"],
  "mood": "calm",
  "created_at": "2026-01-18T01:23:45Z",
  "updated_at": "2026-01-19T10:30:00Z"
}
```

**错误响应**：

```json
{
  "error": "Entry not found"
}
```

#### 3. 创建记录

**接口**：`POST /entries`

**请求参数**：

```json
{
  "date": "2026-01-20",
  "type": "note",
  "title": "今天的记录",
  "content": "今天是个好日子。",
  "images": ["2026/img_003.png"],
  "mood": "happy",
  "userId": "user123"
}
```

**响应**：

```json
{
  "id": "20260120-001",
  "userId": "user123",
  "date": "2026-01-20",
  "type": "note",
  "title": "今天的记录",
  "content": "今天是个好日子。",
  "images": ["2026/img_003.png"],
  "mood": "happy",
  "created_at": "2026-01-20T15:30:00Z"
}
```

**错误响应**：

```json
{
  "error": "Date and content are required"
}
```

#### 4. 更新记录

**接口**：`PUT /entries/:id`

**请求参数**：

```json
{
  "date": "2026-01-20",
  "type": "thought",
  "title": "修改后的标题",
  "content": "修改后的内容。",
  "images": ["2026/img_003.png"],
  "mood": "calm",
  "userId": "user123"
}
```

**响应**：

```json
{
  "id": "20260120-001",
  "userId": "user123",
  "date": "2026-01-20",
  "type": "thought",
  "title": "修改后的标题",
  "content": "修改后的内容。",
  "images": ["2026/img_003.png"],
  "mood": "calm",
  "created_at": "2026-01-20T15:30:00Z",
  "updated_at": "2026-01-20T16:45:00Z"
}
```

**错误响应**：

```json
{
  "error": "Entry not found"
}
```

#### 5. 删除记录

**接口**：`DELETE /entries/:id?userId={userId}`

**请求参数**：

- `id`（路径参数）：记录 ID
- `userId`（查询参数）：用户 ID

**响应**：

```json
{
  "message": "Entry deleted successfully"
}
```

**错误响应**：

```json
{
  "error": "Entry not found"
}
```

### 图片相关接口

#### 1. 上传图片

**接口**：`POST /upload`

**请求参数**：

- `image`（FormData）：图片文件
- 请求头：`user-id: {userId}`

**响应**：

```json
{
  "path": "user123/image-1705680000000-123456789.png"
}
```

**错误响应**：

```json
{
  "error": "Only image files are allowed!"
}
```

#### 2. 获取图片

**接口**：`GET /images/:path`

**请求参数**：

- `path`（路径参数）：图片路径（如 `user123/image-1705680000000-123456789.png`）

**响应**：图片文件

---

## 功能模块详解

### 1. 用户认证模块

#### 功能描述

- 用户注册：新用户可以创建账号
- 用户登录：已有用户可以登录系统
- 退出登录：用户可以安全退出
- 数据隔离：每个用户的数据完全独立

#### 技术实现

- 前端：使用 localStorage 存储登录状态
- 后端：使用 JSON 文件存储用户信息
- 安全：密码使用哈希存储（实际项目中应使用 bcrypt）

#### 代码示例

```javascript
// 前端 - 登录状态管理
const login = (user) => {
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("currentUser", JSON.stringify(user));
  router.push("/");
};

const logout = () => {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");
  router.push("/login");
};

const getCurrentUser = () => {
  const user = localStorage.getItem("currentUser");
  return user ? JSON.parse(user) : null;
};
```

```javascript
// 后端 - 用户注册
router.post("/register", (req, res) => {
  const { username, password } = req.body;
  const users = JSON.parse(fs.readFileSync(usersPath, "utf8") || "[]");

  if (users.find((u) => u.username === username)) {
    return res.status(400).json({ error: "Username already exists" });
  }

  const newUser = {
    id: generateId(),
    username,
    password: hashPassword(password), // 实际应使用 bcrypt
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
  res.json(newUser);
});
```

### 2. 记录管理模块

#### 功能描述

- 创建记录：用户可以创建新的日记记录
- 查看记录：用户可以查看所有记录列表
- 记录详情：用户可以查看单条记录的详细信息
- 编辑记录：用户可以修改已有记录
- 删除记录：用户可以删除不需要的记录

#### 技术实现

- 前端：使用 Vue 3 Composition API 管理状态
- 后端：使用 Express 路由处理请求
- 存储：使用 JSON 文件存储记录数据

#### 代码示例

```javascript
// 前端 - 创建记录
const handleSubmit = async () => {
  try {
    submitting.value = true;
    const images = await uploadImages();
    const payload = {
      ...formData.value,
      images,
    };
    await entriesApi.create(payload);
    playConfetti();
    resetForm();
  } catch (error) {
    console.error("Failed to create entry:", error);
    alert("Save failed, please try again");
  } finally {
    submitting.value = false;
  }
};
```

```javascript
// 后端 - 创建记录
router.post("/", (req, res) => {
  try {
    const { date, type, title, content, images, mood, userId } = req.body;
    const userFileStore = getUserFileStore(userId);
    const id = generateSimpleId(date);
    const createdAt = new Date().toISOString();

    const entry = {
      id,
      userId,
      date,
      type: type || "note",
      title: title || "",
      content,
      images: images || [],
      mood: mood || "neutral",
      created_at: createdAt,
    };

    userFileStore.writeFile(`entries/${id}.json`, entry);

    const indexEntry = {
      id,
      userId,
      date,
      title: entry.title,
      type: entry.type,
      mood: entry.mood,
    };

    const index = userFileStore.readFile("index.json") || [];
    index.push(indexEntry);
    userFileStore.writeFile("index.json", index);

    res.status(201).json(entry);
  } catch (error) {
    console.error("Error creating entry:", error);
    res.status(500).json({ error: "Failed to create entry" });
  }
});
```

### 3. 图片上传模块

#### 功能描述

- 图片上传：用户可以上传图片到记录中
- 图片预览：上传前可以预览图片
- 图片删除：可以删除已上传的图片
- 图片展示：在记录详情中展示图片

#### 技术实现

- 前端：使用 FileReader 预览图片
- 后端：使用 Multer 处理文件上传
- 存储：图片存储在 `images/{userId}/` 目录

#### 代码示例

```javascript
// 前端 - 图片上传
const processFiles = (files) => {
  files.forEach((file) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        previewImages.value.push({
          file,
          preview: e.target.result,
        });
      };
      reader.readAsDataURL(file);
    }
  });
};

const uploadImages = async () => {
  const uploadedPaths = [];
  for (const img of previewImages.value) {
    try {
      const result = await uploadApi.uploadImage(img.file);
      uploadedPaths.push(result.path);
    } catch (error) {
      console.error("Failed to upload image:", error);
    }
  }
  return uploadedPaths;
};
```

```javascript
// 后端 - 图片上传
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const userId = req.headers["user-id"];
    const userDir = path.join(__dirname, "images", userId);
    if (!fs.existsSync(userDir)) {
      fs.mkdirSync(userDir, { recursive: true });
    }
    cb(null, userDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(
      path.extname(file.originalname).toLowerCase(),
    );
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"));
    }
  },
});

router.post("/", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }
  res.json({
    path: `${req.headers["user-id"]}/${req.file.filename}`,
  });
});
```

### 4. 数据可视化模块

#### 功能描述

- 心情统计：展示各种心情的分布情况
- 每周趋势：展示每周的记录数量趋势
- 日历热力图：展示每天的记录数量分布
- 总记录数：展示用户的总记录数

#### 技术实现

- 前端：使用 Chart.js 和 ECharts 绘制图表
- 数据：从后端获取记录数据
- 计算：在前端进行数据统计和计算

#### 代码示例

```javascript
// 前端 - 数据统计
const happyEntries = computed(
  () => entries.value.filter((e) => e.mood === "happy").length,
);
const calmEntries = computed(
  () => entries.value.filter((e) => e.mood === "calm").length,
);
const sadEntries = computed(
  () => entries.value.filter((e) => e.mood === "sad").length,
);
const excitedEntries = computed(
  () => entries.value.filter((e) => e.mood === "excited").length,
);
const tiredEntries = computed(
  () => entries.value.filter((e) => e.mood === "tired").length,
);

const initMoodChart = () => {
  const ctx = moodChart.value.getContext("2d");
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Happy", "Calm", "Sad", "Excited", "Tired"],
      datasets: [
        {
          data: [
            happyEntries.value,
            calmEntries.value,
            sadEntries.value,
            excitedEntries.value,
            tiredEntries.value,
          ],
          backgroundColor: [
            "#4ade80",
            "#4a90e2",
            "#ff6b6b",
            "#ffd93d",
            "#a0aec0",
          ],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: "#9ca3af",
            padding: 20,
            font: { size: 12 },
          },
        },
      },
    },
  });
};
```

---

## 开发指南

### 环境要求

- Node.js：18.x 或更高版本
- npm：8.x 或更高版本
- 浏览器：支持 ES6+ 的现代浏览器

### 安装依赖

**后端依赖**：

```bash
cd server
npm install
```

**前端依赖**：

```bash
cd client
npm install
```

### 启动服务

**启动后端服务**：

```bash
cd server
npm start
```

- 端口：3000
- API 地址：http://localhost:3000

**启动前端开发服务器**：

```bash
cd client
npm run dev
```

- 端口：5173
- 应用地址：http://localhost:5173

### 构建生产版本

**构建前端**：

```bash
cd client
npm run build
```

- 输出目录：`client/dist`
- 可以部署到任何静态文件服务器

### 数据备份

**备份数据**：

```bash
# 备份用户数据
cp -r server/data server/data.backup

# 备份图片
cp -r server/images server/images.backup
```

**恢复数据**：

```bash
# 恢复用户数据
cp -r server/data.backup server/data

# 恢复图片
cp -r server/images.backup server/images
```

---

## 配置说明

### 后端配置

**文件**：`server/config.json`

**配置项**：

```json
{
  "port": 3000,
  "dataPath": "./data",
  "entriesPath": "./data/entries",
  "indexPath": "./data/index.json",
  "imagesPath": "./images",
  "cors": {
    "origin": "*",
    "methods": ["GET", "POST", "PUT", "DELETE"],
    "allowedHeaders": ["Content-Type", "Authorization"]
  }
}
```

**配置说明**：

- `port`：后端服务端口
- `dataPath`：数据存储根目录
- `entriesPath`：记录文件存储目录
- `indexPath`：索引文件路径
- `imagesPath`：图片存储目录
- `cors`：跨域配置

### 前端配置

**文件**：`client/vite.config.js`

**配置项**：

```javascript
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
});
```

**文件**：`client/tailwind.config.js`

**配置项**：

```javascript
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "bg-main": "#111827",
        "bg-card": "#1f2937",
        "text-main": "#f3f4f6",
        "text-secondary": "#9ca3af",
        "text-tertiary": "#6b7280",
        "primary-blue": "#2d7cf0",
        "accent-yellow": "#fbbf24",
      },
      fontFamily: {
        opensans: ["Open Sans", "sans-serif"],
      },
      fontSize: {
        welcome: "2rem",
        title: "1.5rem",
        body: "1rem",
        caption: "0.875rem",
      },
    },
  },
};
```

---

## 注意事项

### 安全注意事项

- 密码存储：实际项目中应使用 bcrypt 等安全哈希算法
- 输入验证：所有用户输入都应进行验证和清理
- 文件上传：限制文件类型和大小，防止恶意上传
- 跨域配置：生产环境应配置具体的允许来源

### 性能优化

- 图片压缩：上传前压缩图片以减少存储空间
- 懒加载：大量记录时使用分页或懒加载
- 缓存策略：合理使用浏览器缓存和本地存储
- 代码分割：使用路由级别的代码分割

### 数据管理

- 定期备份：建议定期备份数据目录
- 数据迁移：如需迁移数据库，可编写迁移脚本
- 索引优化：大量数据时可考虑优化索引结构
- 文件清理：定期清理无用的图片文件

---

## 未来扩展

### 功能扩展

- 全文搜索：支持对记录内容进行全文搜索
- 标签系统：支持为记录添加多个标签
- 数据导出：支持导出为 Markdown、PDF 等格式
- 云同步：支持数据同步到云端
- 主题切换：支持亮色/暗色主题切换
- 多语言：支持国际化

### 技术升级

- 数据库升级：使用 SQLite 替换 JSON 存储
- 桌面应用：使用 Electron 打包为桌面应用
- PWA 支持：添加渐进式 Web 应用支持
- 离线支持：使用 Service Worker 支持离线访问
- 实时同步：使用 WebSocket 实现多设备同步

---

## 许可证

MIT License
