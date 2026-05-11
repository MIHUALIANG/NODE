# Dark Diary 项目面试介绍

## 一、项目概述

**项目名称**：Dark Diary（暗色日记系统）

**项目类型**：前后端分离的个人记录系统

**核心价值**：提供一个简洁、高效、隐私安全的本地日记记录平台，支持多用户、数据可视化、心情追踪等功能。

**开发周期**：独立完成，从需求分析到部署上线

---

## 二、技术架构

### 整体架构

```
┌─────────────────────────────────────────────────┐
│           前端 (Vue 3 + Vite)            │
│  ┌──────────────────────────────────────┐  │
│  │  用户界面层                        │  │
│  │  - Vue 3 组件化开发              │  │
│  │  - Vue Router 路由管理           │  │
│  │  - Tailwind CSS 样式             │  │
│  │  - ECharts 数据可视化            │  │
│  └──────────────────────────────────────┘  │
│  ┌──────────────────────────────────────┐  │
│  │  业务逻辑层                        │  │
│  │  - Axios 封装                   │  │
│  │  - 状态管理（响应式）             │  │
│  │  - 表单验证                      │  │
│  └──────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
                    ↓ HTTP API
┌─────────────────────────────────────────────────┐
│         后端 (Node.js + Express)          │
│  ┌──────────────────────────────────────┐  │
│  │  接口层                           │  │
│  │  - RESTful API 设计               │  │
│  │  - 路由管理                      │  │
│  │  - 中间件机制                    │  │
│  └──────────────────────────────────────┘  │
│  ┌──────────────────────────────────────┐  │
│  │  业务逻辑层                       │  │
│  │  - 用户认证                      │  │
│  │  - 数据验证                      │  │
│  │  - 权限控制                      │  │
│  └──────────────────────────────────────┘  │
│  ┌──────────────────────────────────────┐  │
│  │  数据访问层                       │  │
│  │  - JSON 文件存储                 │  │
│  │  - 用户数据隔离                   │  │
│  │  - 文件上传管理                  │  │
│  └──────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

### 技术栈

**前端**：
- Vue 3（Composition API）
- Vue Router 4（路由管理）
- Vite（构建工具）
- Axios（HTTP 客户端）
- Tailwind CSS（样式框架）
- Element Plus（UI 组件库）
- ECharts（数据可视化）
- Lottie-web（动画库）

**后端**：
- Node.js（运行时）
- Express（Web 框架）
- Multer（文件上传）
- CORS（跨域处理）
- JSON 文件（数据存储）

---

## 三、核心功能模块

### 1. 用户认证系统

**功能描述**：
- 用户注册（用户名、密码）
- 用户登录（身份验证）
- 登录状态管理（localStorage）
- 路由守卫（权限控制）
- 退出登录

**技术实现**：
```javascript
// 前端：登录状态管理
const login = (user) => {
  localStorage.setItem('isLoggedIn', 'true');
  localStorage.setItem('user', JSON.stringify(user));
  router.push('/');
};

// 后端：用户注册
router.post('/register', (req, res) => {
  const { username, password } = req.body;
  const newUser = {
    id: generateId(),
    username,
    password: hashPassword(password),
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  fs.writeFileSync(usersPath, JSON.stringify(users));
  res.json(newUser);
});
```

**设计亮点**：
- 使用 localStorage 持久化登录状态
- 路由守卫保护需要认证的页面
- 用户数据完全隔离，确保隐私安全

### 2. 记录管理系统

**功能描述**：
- 创建记录（日期、类型、标题、内容、心情、图片）
- 查看记录列表（支持筛选和搜索）
- 查看记录详情
- 编辑记录（修改已有记录）
- 删除记录

**技术实现**：
```javascript
// 前端：创建记录
const handleSubmit = async () => {
  const images = await uploadImages();
  const payload = {
    date: formData.value.date,
    type: formData.value.type,
    title: formData.value.title,
    content: formData.value.content,
    images,
    mood: formData.value.mood,
    userId: user.id
  };
  await entriesApi.create(payload);
  playConfetti();
  resetForm();
};

// 后端：创建记录
router.post('/', (req, res) => {
  const entry = {
    id: generateSimpleId(date),
    userId,
    date,
    type,
    title,
    content,
    images,
    mood,
    created_at: new Date().toISOString()
  };
  userFileStore.writeFile(`entries/${id}.json`, entry);
  updateIndex(entry);
  res.status(201).json(entry);
});
```

**设计亮点**：
- RESTful API 设计（GET/POST/PUT/DELETE）
- 编辑功能支持，避免重复创建记录
- 图片上传支持，增强记录表现力

### 3. 数据可视化系统

**功能描述**：
- 心情分布统计（饼图）
- 每周记录趋势（折线图）
- 日历热力图（记录密度）
- 今日记录数统计
- Sad 比例统计

**技术实现**：
```javascript
// 心情分布计算
const moodData = computed(() => {
  const moodCounts = {};
  entries.value.forEach((entry) => {
    if (entry.mood) {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    }
  });
  return {
    labels: Object.keys(moodCounts),
    data: Object.values(moodCounts),
    colors: Object.keys(moodCounts).map(mood => moodColors[mood])
  };
});

// 每周趋势计算
const weeklyData = computed(() => {
  const last7Days = [];
  const counts = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    const count = entries.value.filter(e => e.date === dateStr).length;
    last7Days.push(date.toLocaleDateString('en-US', { weekday: 'short' }));
    counts.push(count);
  }
  return { labels: last7Days, data: counts };
});
```

**设计亮点**：
- 使用 ECharts 实现多种图表类型
- 响应式设计，适配不同屏幕尺寸
- 实时计算，数据变化自动更新

### 4. 图片上传系统

**功能描述**：
- 支持图片上传
- 图片预览
- 图片删除
- 按用户隔离存储

**技术实现**：
```javascript
// 前端：图片上传
const uploadImages = async () => {
  const uploadedPaths = [];
  for (const img of previewImages.value) {
    const result = await uploadApi.uploadImage(img.file);
    uploadedPaths.push(result.path);
  }
  return uploadedPaths;
};

// 后端：图片上传
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const userId = req.headers['user-id'];
    const userDir = path.join(__dirname, 'images', userId);
    if (!fs.existsSync(userDir)) {
      fs.mkdirSync(userDir, { recursive: true });
    }
    cb(null, userDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});
```

**设计亮点**：
- 使用 Multer 处理 multipart/form-data
- 按用户隔离存储，确保数据安全
- 文件类型和大小限制，防止恶意上传

---

## 四、核心设计点

### 1. 前后端分离架构

**设计理念**：
- 前端负责用户界面和交互
- 后端负责业务逻辑和数据存储
- 通过 RESTful API 进行通信

**优势**：
- 前后端独立开发和部署
- 前端可以使用任何框架
- 后端可以提供多个前端（Web、Mobile）
- 便于团队协作

**实现**：
```javascript
// 前端：API 封装
const api = axios.create({
  baseURL: '/api',
  timeout: 10000
});

api.interceptors.request.use(config => {
  const user = getCurrentUser();
  if (user) {
    config.params = { ...config.params, userId: user.id };
  }
  return config;
});

// 后端：CORS 配置
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

### 2. 数据隔离设计

**设计理念**：
- 每个用户的数据完全独立
- 防止用户之间数据泄露
- 便于数据管理和迁移

**实现**：
```
data/
├── user123/          # 用户 123 的数据
│   ├── entries/
│   │   ├── 20260118-001.json
│   │   └── 20260119-002.json
│   └── index.json
├── user456/          # 用户 456 的数据
│   ├── entries/
│   └── index.json
```

**代码实现**：
```javascript
// 后端：按用户隔离存储
const getUserFileStore = (userId) => {
  return new FileStore(config.dataPath, userId);
};

router.get('/', (req, res) => {
  const { userId } = req.query;
  const userFileStore = getUserFileStore(userId);
  const entries = userFileStore.readFile('index.json');
  res.json(entries);
});
```

### 3. RESTful API 设计

**设计原则**：
- 使用 HTTP 方法表示操作类型
- 使用资源路径表示操作对象
- 统一的响应格式
- 合理的 HTTP 状态码

**API 设计**：
```
GET    /entries           # 获取记录列表
GET    /entries/:id       # 获取记录详情
POST   /entries           # 创建新记录
PUT    /entries/:id       # 更新记录
DELETE /entries/:id       # 删除记录
```

**响应格式**：
```json
// 成功响应
{
  "id": "20260118-001",
  "date": "2026-01-18",
  "title": "标题",
  "content": "内容"
}

// 错误响应
{
  "error": "User ID is required"
}
```

### 4. 响应式数据管理

**设计理念**：
- 使用 Vue 3 的 Composition API
- 使用 `ref` 和 `computed` 管理状态
- 数据变化自动触发 UI 更新

**实现**：
```javascript
const entries = ref([]);
const loading = ref(true);

// 计算属性自动响应数据变化
const todayEntries = computed(() => {
  const today = new Date().toISOString().split('T')[0];
  return entries.value.filter(e => e.date === today).length;
});

const sadEntries = computed(() => {
  return entries.value.filter(e => e.mood === 'sad').length;
});
```

**优势**：
- 数据变化自动更新 UI
- 代码简洁，易于维护
- 性能优化，computed 自动缓存

### 5. 路由守卫设计

**设计理念**：
- 保护需要认证的页面
- 自动重定向未登录用户
- 防止未授权访问

**实现**：
```javascript
router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  
  if (to.meta.requiresAuth && !isLoggedIn) {
    next('/login');
  } else if (to.path === '/login' && isLoggedIn) {
    next('/');
  } else {
    next();
  }
});
```

### 6. Axios 封装设计

**设计理念**：
- 统一配置管理
- 自动处理响应数据
- 统一错误处理
- 自动添加用户认证信息

**实现**：
```javascript
const api = axios.create({
  baseURL: '/api',
  timeout: 10000
});

// 响应拦截器：自动提取 data
api.interceptors.response.use(
  response => response.data,
  error => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// 请求拦截器：自动添加 userId
api.interceptors.request.use(config => {
  const user = getCurrentUser();
  if (user) {
    config.params = { ...config.params, userId: user.id };
  }
  return config;
});

// API 模块化
export const entriesApi = {
  getAll() {
    return api.get('/entries');
  },
  getById(id) {
    return api.get(`/entries/${id}`);
  },
  create(data) {
    return api.post('/entries', data);
  },
  update(id, data) {
    return api.put(`/entries/${id}`, data);
  },
  delete(id) {
    return api.delete(`/entries/${id}`);
  }
};
```

---

## 五、技术难点与解决方案

### 难点 1：数据存储方案选择

**问题**：
- 传统数据库（MySQL、MongoDB）需要额外配置
- 本地运行希望轻量级、易部署

**解决方案**：
- 使用 JSON 文件存储
- 按用户隔离数据目录
- 使用索引文件提高查询效率

**优势**：
- 无需数据库服务器
- 易于迁移和备份
- 人类可读，便于调试

### 难点 2：图片上传和存储

**问题**：
- 需要处理 multipart/form-data
- 需要限制文件类型和大小
- 需要按用户隔离存储

**解决方案**：
- 使用 Multer 中间件处理文件上传
- 配置文件类型过滤（只允许图片）
- 配置文件大小限制（10MB）
- 按用户 ID 创建独立目录

### 难点 3：数据可视化实现

**问题**：
- 需要多种图表类型
- 需要响应式设计
- 需要实时计算

**解决方案**：
- 使用 ECharts 实现多种图表
- 使用 computed 属性实时计算数据
- 配置响应式选项，自动适应容器大小

### 难点 4：前端工程化配置

**问题**：
- 需要快速开发体验
- 需要优化的生产构建
- 需要解决跨域问题

**解决方案**：
- 使用 Vite 提供快速冷启动和 HMR
- 配置开发服务器代理解决跨域
- 使用路径别名简化导入

---

## 六、性能优化

### 前端优化

1. **代码分割**：Vite 自动按路由分割代码
2. **Tree-shaking**：自动移除未使用的代码
3. **资源压缩**：生产构建自动压缩 JS 和 CSS
4. **懒加载**：图片和组件按需加载
5. **响应式计算**：computed 自动缓存计算结果

### 后端优化

1. **文件缓存**：JSON 文件读取可以添加缓存层
2. **索引优化**：使用 index.json 提高查询效率
3. **异步处理**：使用 Promise 和 async/await 避免阻塞

---

## 七、项目亮点

1. **完整的全栈开发**：从前端 UI 到后端 API，独立完成
2. **现代化技术栈**：Vue 3 + Vite + Express，符合行业最佳实践
3. **数据隐私安全**：用户数据完全隔离，本地运行
4. **良好的用户体验**：暗色主题、响应式设计、流畅动画
5. **代码质量高**：模块化、组件化、可维护性强
6. **工程化完善**：构建工具、包管理、代码规范

---

## 八、面试回答要点

### 项目介绍
"这是一个基于前后端分离架构的个人记录系统，前端使用 Vue 3 + Vite，后端使用 Node.js + Express，数据存储使用 JSON 文件。项目支持多用户、数据可视化、图片上传等功能，采用暗色主题设计，注重用户体验和数据隐私。"

### 技术栈
"前端使用 Vue 3 的 Composition API 进行组件化开发，使用 Vue Router 管理路由，Tailwind CSS 处理样式，ECharts 实现数据可视化。后端使用 Express 框架提供 RESTful API，使用 Multer 处理文件上传，JSON 文件存储数据。"

### 核心功能
"主要功能包括用户认证、记录管理（增删改查）、数据可视化（心情分布、每周趋势、日历热力图）、图片上传等。每个用户的数据完全隔离，确保隐私安全。"

### 技术难点
"主要难点包括数据存储方案选择、图片上传处理、数据可视化实现等。我选择 JSON 文件存储来简化部署，使用 Multer 处理文件上传，使用 ECharts 实现多种图表类型。"

### 项目亮点
"项目亮点在于完整的前后端分离架构、良好的代码组织、现代化的技术栈、注重用户体验和数据隐私。独立完成从需求分析到部署上线的全流程。"

---

## 九、技术细节补充

### 前端工程化

**构建工具**：Vite
- 快速冷启动
- 热模块替换（HMR）
- 优化的生产构建
- 路径别名配置（@ 指向 ./src）

**模块化**：ES6 Modules
- 使用 import/export 语法
- 原生 ESM 支持

**CSS 预处理**：Tailwind CSS + PostCSS
- JIT（即时编译）模式
- 自定义主题配置
- 响应式设计工具
- Autoprefixer 自动添加浏览器前缀

**组件化**：Vue SFC
- 单文件组件（SFC）
- 模板、脚本、样式分离
- 作用域样式（scoped）
- Composition API

### 后端架构

**路由设计**：Express Router
- 模块化路由
- 中间件机制
- 参数解析

**中间件**：
- CORS：跨域处理
- Body Parser：请求体解析
- Multer：文件上传处理

**数据访问**：
- FileStore 工具类封装
- Promise 化文件操作
- 用户数据隔离

---

## 十、项目总结

Dark Diary 是一个完整的前后端分离项目，涵盖了现代 Web 开发的各个方面：

1. **技术栈现代化**：使用 Vue 3、Vite、Express 等主流技术
2. **架构清晰**：前后端分离，职责明确
3. **功能完整**：用户认证、记录管理、数据可视化、图片上传
4. **代码质量高**：模块化、组件化、可维护性强
5. **用户体验好**：暗色主题、响应式设计、流畅动画
6. **数据安全**：用户数据隔离，隐私保护

这个项目展示了我对全栈开发的理解和实践能力，包括前端工程化、后端 API 设计、数据存储方案、性能优化等方面的经验。
