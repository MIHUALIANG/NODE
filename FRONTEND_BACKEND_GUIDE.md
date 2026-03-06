# 前后端技术详解

## 目录

1. [前后端概述](#前后端概述)
2. [前端详解](#前端详解)
3. [后端详解](#后端详解)
4. [技术栈对比](#技术栈对比)
5. [路由详解](#路由详解)
6. [数据交互](#数据交互)
7. [开发模式](#开发模式)
8. [部署方式](#部署方式)

---

## 前后端概述

### 什么是前端

**前端（Frontend）**：用户直接交互的部分，运行在浏览器中，负责展示用户界面和处理用户交互。

**核心职责**：

- 用户界面展示
- 用户交互处理
- 数据展示和渲染
- 页面导航和路由
- 表单验证和提交

**运行环境**：

- 浏览器（Chrome、Firefox、Safari、Edge 等）
- 移动端浏览器（iOS Safari、Android Chrome 等）

**技术特点**：

- 运行在客户端
- 直接访问浏览器 API
- 响应式设计
- 实时交互

### 什么是后端

**后端（Backend）**：服务器端系统，负责处理业务逻辑、数据存储和 API 接口。

**核心职责**：

- 业务逻辑处理
- 数据存储和管理
- API 接口提供
- 用户认证和授权
- 文件上传和处理

**运行环境**：

- 服务器（Linux、Windows、macOS）
- 云服务器（AWS、阿里云、腾讯云等）
- 容器（Docker、Kubernetes）

**技术特点**：

- 运行在服务器端
- 访问服务器资源（文件系统、数据库等）
- 处理并发请求
- 安全性控制

### 前后端对比

| 特性     | 前端                  | 后端                  |
| -------- | --------------------- | --------------------- |
| 运行位置 | 浏览器                | 服务器                |
| 主要功能 | 用户界面展示          | 业务逻辑处理          |
| 技术     | Vue、React、Angular   | Node.js、Python、Java |
| 框架     | Vue.js、React         | Express、Django       |
| 数据存储 | LocalStorage、Session | 数据库、文件          |
| 用户交互 | 直接交互              | 通过 API 交互         |

### 前后端关系

```
用户
  ↓
前端（浏览器）
  ↓ 发送请求
后端（服务器）
  ↓ 返回数据
前端（浏览器）
  ↓ 渲染数据
用户
```

**类比说明**：

- **餐厅类比**：
  - 前端 = 菜单和餐桌（客户直接看到和使用的部分）
  - 后端 = 厨房和仓库（客户看不到但依赖的部分）

- **购物类比**：
  - 前端 = 购物网站（用户浏览和下单的界面）
  - 后端 = 仓库和物流（处理订单和发货的系统）

---

## 前端详解

### 前端编程语言

#### 1. HTML（超文本标记语言）

**作用**：定义网页的结构和内容

**特点**：

- 标记语言，不是编程语言
- 描述页面结构
- 语义化标签

**示例**：

```html
<!DOCTYPE html>
<html>
  <head>
    <title>页面标题</title>
  </head>
  <body>
    <h1>标题</h1>
    <p>段落内容</p>
  </body>
</html>
```

#### 2. CSS（层叠样式表）

**作用**：定义网页的样式和布局

**特点**：

- 样式表语言
- 控制页面外观
- 响应式设计

**示例**：

```css
.container {
  display: flex;
  justify-content: center;
  background-color: #f5f5f5;
}

.button {
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border-radius: 4px;
}
```

#### 3. JavaScript

**作用**：实现网页的交互功能

**特点**：

- 编程语言
- 动态类型
- 事件驱动

**示例**：

```javascript
const button = document.querySelector(".button");
button.addEventListener("click", () => {
  alert("按钮被点击");
});
```

#### 4. TypeScript

**作用**：JavaScript 的超集，添加类型系统

**特点**：

- 静态类型检查
- 更好的 IDE 支持
- 编译为 JavaScript

**示例**：

```typescript
interface User {
  name: string;
  age: number;
}

const user: User = {
  name: "张三",
  age: 25,
};
```

### 前端框架

#### 1. Vue.js

**特点**：

- 渐进式框架
- 学习曲线平缓
- 双向数据绑定
- 组件化开发

**适用场景**：

- 中小型项目
- 快速开发
- 团队协作

#### 2. React

**特点**：

- 组件化框架
- 虚拟 DOM
- 单向数据流
- 生态丰富

**适用场景**：

- 大型项目
- 复杂应用
- 需要高性能

#### 3. Angular

**特点**：

- 完整框架
- TypeScript 支持
- 依赖注入
- 双向数据绑定

**适用场景**：

- 企业级应用
- 大型团队项目
- 需要完整解决方案

#### 4. Svelte

**特点**：

- 编译时框架
- 无虚拟 DOM
- 代码量少
- 性能优秀

**适用场景**：

- 小型项目
- 追求性能
- 学习新框架

### 前端技术栈

#### 1. 运行时环境

**浏览器环境**：

- DOM（文档对象模型）：操作 HTML 元素
- BOM（浏览器对象模型）：操作浏览器窗口
- Web API：Fetch、LocalStorage、IndexedDB 等
- JavaScript 引擎：V8（Chrome）、SpiderMonkey（Firefox）等

**特点**：

- 沙箱环境：受限的访问权限
- 异步执行：不阻塞主线程
- 事件驱动：响应用户交互

#### 2. 前端框架

**作用**：

- 组件化开发
- 状态管理
- 路由管理
- 生命周期管理

**主流框架**：

- Vue.js：渐进式框架，学习曲线平缓
- React：组件化框架，生态丰富
- Angular：完整框架，适合大型项目

**Vue.js 核心特性**：

```javascript
// 响应式系统
const count = ref(0);
count.value++; // 自动触发更新

// 计算属性
const doubled = computed(() => count.value * 2);

// 生命周期
onMounted(() => {
  console.log("组件已挂载");
});

// 组件通信
const emit = defineEmits(["update"]);
emit("update", newValue);
```

#### 3. 构建工具

**作用**：

- 代码打包和压缩
- 模块化处理
- 开发服务器
- 热更新（HMR）

**主流工具**：

- Vite：快速、轻量的构建工具
- Webpack：功能强大的打包工具
- Rollup：高效的模块打包器

**Vite 核心特性**：

```javascript
// 开发服务器
vite dev  // 极速冷启动，即时 HMR

// 生产构建
vite build  // 基于 Rollup 的优化打包

// 预览构建
vite preview  // 预览生产构建
```

#### 4. CSS 框架

**作用**：

- 响应式设计
- 样式复用
- 主题管理
- 工具类

**主流框架**：

- Tailwind CSS：实用优先的 CSS 框架
- Bootstrap：组件化的 CSS 框架
- Bulma：轻量级的 CSS 框架

**Tailwind CSS 核心特性**：

```vue
<template>
  <!-- 响应式设计 -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    <div class="p-6 bg-white rounded-lg shadow-md">
      <h1 class="text-2xl font-bold text-gray-800">Title</h1>
    </div>
  </div>
</template>
```

#### 5. HTTP 客户端

**作用**：

- 发送 HTTP 请求
- 处理响应数据
- 请求/响应拦截
- 错误处理

**主流库**：

- Axios：基于 Promise 的 HTTP 客户端
- Fetch：浏览器原生 API
- SuperAgent：优雅的 HTTP 客户端

**Axios 核心特性**：

```javascript
// 创建实例
const api = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 10000,
});

// 请求拦截器
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 响应拦截器
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  },
);

// 发送请求
const response = await api.get("/entries");
const data = response.data;
```

### 前端核心概念

#### 1. 组件化

**概念**：将 UI 拆分为独立、可复用的组件

**优势**：

- 代码复用
- 易于维护
- 团队协作
- 测试友好

**示例**：

```vue
<!-- 父组件 -->
<template>
  <div>
    <MoodSelector v-model="mood" />
    <MoodTag :mood="mood" />
  </div>
</template>

<script setup>
import MoodSelector from "@/components/MoodSelector.vue";
import MoodTag from "@/components/MoodTag.vue";

const mood = ref("neutral");
</script>
```

#### 2. 状态管理

**概念**：管理应用中的共享状态

**方案**：

- Props/Emits：父子组件通信
- Provide/Inject：跨层级组件通信
- Pinia/Vuex：全局状态管理

**示例**：

```javascript
// 使用 Props 传递数据
const props = defineProps({
  mood: {
    type: String,
    required: true,
  },
});

// 使用 Emits 触发事件
const emit = defineEmits(["update"]);
const selectMood = (mood) => {
  emit("update", mood);
};
```

#### 3. 路由管理

**概念**：管理页面导航和 URL

**功能**：

- 声明式路由
- 动态路由参数
- 路由守卫
- 编程式导航

**示例**：

```javascript
// 路由配置
const routes = [
  { path: "/", component: Home },
  { path: "/records", component: Records },
  { path: "/detail/:id", component: Detail },
];

// 编程式导航
router.push("/records");
router.push(`/detail/${entryId}`);

// 路由守卫
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isLoggedIn()) {
    next("/login");
  } else {
    next();
  }
});
```

#### 4. 响应式设计

**概念**：适配不同屏幕尺寸的设备

**断点**：

- Mobile：< 768px
- Tablet：768px - 1024px
- Desktop：> 1024px

**示例**：

```vue
<template>
  <div class="container">
    <!-- 移动端显示 -->
    <div class="md:hidden">Mobile Layout</div>
    <!-- 桌面端显示 -->
    <div class="hidden md:block">Desktop Layout</div>
  </div>
</template>
```

---

## 后端详解

### 后端编程语言

#### 1. JavaScript (Node.js)

**作用**：在服务器端运行 JavaScript

**特点**：

- 事件驱动架构
- 非阻塞 I/O
- 单线程事件循环
- 跨平台支持

**适用场景**：

- 实时应用（聊天、游戏）
- API 服务
- 微服务架构
- 全栈开发

**示例**：

```javascript
const http = require("http");
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello World");
});
server.listen(3000);
```

#### 2. Python

**作用**：通用编程语言，适合后端开发

**特点**：

- 语法简洁
- 丰富的库
- 快速开发
- 适合数据处理

**适用场景**：

- 数据分析
- 机器学习
- Web 应用
- 自动化脚本

**示例**：

```python
from flask import Flask
app = Flask(__name__)

@app.route('/')
def hello():
    return 'Hello World'

if __name__ == '__main__':
    app.run(port=3000)
```

#### 3. Java

**作用**：企业级后端开发语言

**特点**：

- 静态类型
- 面向对象
- 跨平台（JVM）
- 强大的生态系统

**适用场景**：

- 企业级应用
- 大型系统
- 金融系统
- 高并发应用

**示例**：

```java
import org.springframework.boot.*;
import org.springframework.boot.autoconfigure.*;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
@RestController
public class DemoApplication {
    @GetMapping("/")
    String home() {
        return "Hello World";
    }

    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

#### 4. Go (Golang)

**作用**：Google 开发的编程语言，适合后端开发

**特点**：

- 编译型语言
- 并发支持好
- 性能优秀
- 语法简洁

**适用场景**：

- 高性能服务
- 微服务
- 云原生应用
- 分布式系统

**示例**：

```go
package main

import (
    "fmt"
    "net/http"
)

func handler(w http.ResponseWriter, r *http.Request) {
    fmt.Fprintf(w, "Hello World")
}

func main() {
    http.HandleFunc("/", handler)
    http.ListenAndServe(":3000", nil)
}
```

#### 5. PHP

**作用**：服务器端脚本语言

**特点**：

- 学习简单
- 部署方便
- 适合 Web 开发
- 生态丰富

**适用场景**：

- 内容管理系统
- 快速开发
- 中小型网站
- 电商网站

**示例**：

```php
<?php
echo "Hello World";
?>
```

#### 6. Ruby

**作用**：动态编程语言，适合 Web 开发

**特点**：

- 语法优雅
- 快速开发
- 面向对象
- 社区活跃

**适用场景**：

- 快速原型开发
- Web 应用
- 初创公司项目

**示例**：

```ruby
require 'sinatra'

get '/' do
  'Hello World'
end
```

### 后端框架

#### 1. Express (Node.js)

**特点**：

- 轻量级
- 灵活
- 中间件机制
- 丰富的插件

**适用场景**：

- RESTful API
- 单页应用后端
- 微服务
- 快速开发

**示例**：

```javascript
const express = require("express");
const app = express();

app.get("/api/users", (req, res) => {
  res.json({ users: [] });
});

app.listen(3000);
```

#### 2. Django (Python)

**特点**：

- 完整框架
- ORM 内置
- 管理后台
- 安全性强

**适用场景**：

- 快速开发
- 内容管理系统
- 企业应用
- 数据驱动应用

**示例**：

```python
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

@csrf_exempt
def users(request):
    return JsonResponse({'users': []})
```

#### 3. Flask (Python)

**特点**：

- 轻量级
- 灵活
- 易于扩展
- 学习简单

**适用场景**：

- 小型应用
- 微服务
- API 服务
- 快速原型

**示例**：

```python
from flask import Flask, jsonify
app = Flask(__name__)

@app.route('/api/users')
def users():
    return jsonify({'users': []})
```

#### 4. Spring Boot (Java)

**特点**：

- 企业级框架
- 自动配置
- 生态系统完善
- 适合大型项目

**适用场景**：

- 企业级应用
- 微服务架构
- 金融系统
- 大型系统

**示例**：

```java
@RestController
@RequestMapping("/api")
public class UserController {
    @GetMapping("/users")
    public List<User> getUsers() {
        return userService.getAllUsers();
    }
}
```

#### 5. Gin (Go)

**特点**：

- 高性能
- 轻量级
- 中间件支持
- JSON 验证

**适用场景**：

- 高性能 API
- 微服务
- 云原生应用
- 实时系统

**示例**：

```go
package main

import "github.com/gin-gonic/gin"

func main() {
    r := gin.Default()
    r.GET("/api/users", func(c *gin.Context) {
        c.JSON(200, gin.H{"users": []string{}})
    })
    r.Run(":3000")
}
```

#### 6. Laravel (PHP)

**特点**：

- 优雅的语法
- 完整的生态系统
- Eloquent ORM
- 丰富的功能

**适用场景**：

- 企业应用
- 电商网站
- 内容管理系统
- 快速开发

**示例**：

```php
Route::get('/api/users', function () {
    return response()->json(['users' => []]);
});
```

#### 7. Rails (Ruby)

**特点**：

- 约定优于配置
- 快速开发
- 生成器工具
- 完整的解决方案

**适用场景**：

- 快速原型
- 初创公司
- Web 应用
- SaaS 产品

**示例**：

```ruby
class UsersController < ApplicationController
  def index
    render json: { users: [] }
  end
end
```

### 后端技术栈

#### 1. 运行时环境

**Node.js 特性**：

- 事件驱动架构
- 非阻塞 I/O
- 单线程事件循环
- 跨平台支持

**核心模块**：

```javascript
// 文件系统
const fs = require("fs");
fs.readFile("file.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});

// HTTP 服务器
const http = require("http");
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello World");
});

// 路径处理
const path = require("path");
const filePath = path.join(__dirname, "file.txt");

// 加密模块
const crypto = require("crypto");
const hash = crypto.createHash("sha256");
hash.update("data");
const digest = hash.digest("hex");
```

#### 2. Web 框架

**Express 核心特性**：

- 路由系统
- 中间件机制
- 请求/响应对象增强
- 模板引擎支持

**示例**：

```javascript
const express = require("express");
const app = express();

// 中间件
app.use(express.json());
app.use(cors());

// 路由
app.get("/entries", (req, res) => {
  res.json({ entries: [] });
});

app.post("/entries", (req, res) => {
  const data = req.body;
  res.json({ success: true });
});

// 启动服务器
app.listen(3000);
```

#### 3. 数据存储

**JSON 文件存储**：

- 轻量级：无需数据库服务器
- 易于迁移：直接复制文件
- 易于备份：简单的文件备份
- 人类可读：JSON 格式易于理解

**示例**：

```javascript
// 读取数据
const data = JSON.parse(fs.readFileSync("data.json", "utf8"));

// 写入数据
fs.writeFileSync("data.json", JSON.stringify(data, null, 2));

// 删除数据
fs.unlinkSync("file.json");
```

#### 4. 文件上传

**Multer 特性**：

- 处理 multipart/form-data
- 内存存储或磁盘存储
- 文件大小限制
- 文件类型过滤

**示例**：

```javascript
const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

app.post("/upload", upload.single("file"), (req, res) => {
  res.json({ filename: req.file.filename });
});
```

### 后端核心概念

#### 1. RESTful API

**概念**：使用 HTTP 方法和资源路径设计 API

**HTTP 方法**：

- GET：获取资源
- POST：创建资源
- PUT：更新资源
- DELETE：删除资源

**示例**：

```javascript
// RESTful 路由设计
app.get("/entries", getEntries); // 获取列表
app.get("/entries/:id", getEntry); // 获取详情
app.post("/entries", createEntry); // 创建资源
app.put("/entries/:id", updateEntry); // 更新资源
app.delete("/entries/:id", deleteEntry); // 删除资源
```

#### 2. 中间件

**概念**：在请求和响应之间执行的函数

**类型**：

- 应用级中间件：所有请求都执行
- 路由级中间件：特定路由执行
- 错误处理中间件：处理错误

**示例**：

```javascript
// 日志中间件
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

// 认证中间件
const auth = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  req.user = verifyToken(token);
  next();
};

// 应用中间件
app.use(logger);
app.use("/api", auth);
```

#### 3. 错误处理

**概念**：统一处理应用中的错误

**示例**：

```javascript
// 错误处理中间件
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message,
  });
});

// 404 处理
app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});
```

#### 4. 跨域处理

**概念**：允许不同域的前端访问后端

**CORS 配置**：

```javascript
const cors = require("cors");

app.use(
  cors({
    origin: "*", // 允许所有来源
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
```

---

## 技术栈对比

### Node.js vs Express

#### Node.js - JavaScript 运行时环境

**核心功能**：

- JavaScript 运行环境
- 事件驱动架构
- 非阻塞 I/O
- 丰富的内置模块

**内置模块**：

- `fs`：文件系统操作
- `http`：HTTP 服务器
- `path`：路径处理
- `crypto`：加密功能
- `events`：事件处理

**示例**：

```javascript
// 使用 Node.js 原生 HTTP 模块
const http = require("http");
const server = http.createServer((req, res) => {
  if (req.url === "/api/data" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ data: [] }));
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});
server.listen(3000);
```

#### Express - Web 应用框架

**核心功能**：

- 路由系统
- 中间件机制
- 请求/响应增强
- 静态文件服务

**优势**：

- 简化路由定义
- 自动解析请求体
- 内置错误处理
- 丰富的中间件生态

**示例**：

```javascript
// 使用 Express
const express = require("express");
const app = express();

app.use(express.json());

app.get("/api/data", (req, res) => {
  res.json({ data: [] });
});

app.listen(3000);
```

#### 对比总结

| 特性         | Node.js           | Express                |
| ------------ | ----------------- | ---------------------- |
| **本质**     | JavaScript 运行时 | Web 应用框架           |
| **依赖关系** | 独立运行时        | 依赖 Node.js           |
| **路由**     | 需要手动实现      | 内置路由系统           |
| **中间件**   | 需要手动实现      | 内置中间件机制         |
| **请求解析** | 需要手动解析      | 自动解析 JSON/URL 编码 |
| **静态文件** | 需要手动实现      | 一行代码实现           |
| **代码量**   | 较多              | 较少                   |
| **学习曲线** | 较陡              | 较平缓                 |

**关系类比**：

- Node.js = 汽车引擎（提供动力）
- Express = 汽车车身（提供驾驶体验）

### Vue.js vs React vs Angular

#### Vue.js

**特点**：

- 渐进式框架
- 学习曲线平缓
- 单文件组件
- 双向绑定

**优势**：

- 易于上手
- 文档友好
- 性能优秀
- 社区活跃

#### React

**特点**：

- 组件化框架
- 虚拟 DOM
- 单向数据流
- JSX 语法

**优势**：

- 生态丰富
- 灵活性高
- 企业级应用
- 社区庞大

#### Angular

**特点**：

- 完整框架
- TypeScript 支持
- 依赖注入
- 双向绑定

**优势**：

- 功能完整
- 结构清晰
- 大型项目
- 企业支持

#### 对比总结

| 特性         | Vue.js     | React         | Angular      |
| ------------ | ---------- | ------------- | ------------ |
| **学习曲线** | 平缓       | 中等          | 陡峭         |
| **组件风格** | SFC        | JSX           | TypeScript   |
| **数据绑定** | 双向       | 单向          | 双向         |
| **虚拟 DOM** | 有         | 有            | 有           |
| **状态管理** | Pinia      | Redux/Context | RxJS         |
| **适用场景** | 中小型项目 | 各类项目      | 大型企业项目 |

---

## 路由详解

### 前端路由

#### 概念

**前端路由**：运行在浏览器中，控制页面内容的切换，不需要刷新页面。

**核心功能**：

- URL 管理
- 页面切换
- 参数传递
- 路由守卫

#### Vue Router 示例

**路由配置**：

```javascript
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
    meta: { requiresAuth: true },
  },
  {
    path: "/records",
    name: "Records",
    component: Records,
    meta: { requiresAuth: true },
  },
  {
    path: "/detail/:id",
    name: "Detail",
    component: Detail,
    meta: { requiresAuth: true },
  },
  {
    path: "/editor",
    name: "Editor",
    component: Editor,
    meta: { requiresAuth: true },
  },
  {
    path: "/editor/:id",
    name: "EditorEdit",
    component: Editor,
    meta: { requiresAuth: true },
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 路由守卫
router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  if (to.meta.requiresAuth && !isLoggedIn) {
    next("/login");
  } else if (to.path === "/login" && isLoggedIn) {
    next("/");
  } else {
    next();
  }
});

export default router;
```

**路由使用**：

```javascript
// 编程式导航
import { useRouter } from "vue-router";

const router = useRouter();

router.push("/records");
router.push(`/detail/${entryId}`);
router.replace("/login");

// 获取路由参数
import { useRoute } from "vue-router";

const route = useRoute();

const id = route.params.id;
const query = route.query.page;
```

#### 前端路由特点

**优势**：

- 不刷新页面：提供更好的用户体验
- 快速切换：页面切换速度快
- SEO 友好：支持服务端渲染
- 状态保持：切换页面时保持状态

**劣势**：

- 首屏加载：需要加载所有路由代码
- 复杂性：需要处理路由逻辑
- 浏览器兼容：需要 History API 支持

### 后端路由

#### 概念

**后端路由**：运行在服务器中，控制请求的处理和响应，决定返回什么数据。

**核心功能**：

- URL 路径匹配
- HTTP 方法处理
- 参数解析
- 中间件支持

#### Express 路由示例

**路由配置**：

```javascript
const express = require("express");
const router = express.Router();

// GET 请求
router.get("/", (req, res) => {
  const { userId } = req.query;
  const entries = getEntriesByUser(userId);
  res.json(entries);
});

// POST 请求
router.post("/", (req, res) => {
  const { date, type, title, content, images, mood, userId } = req.body;
  const entry = createEntry({
    date,
    type,
    title,
    content,
    images,
    mood,
    userId,
  });
  res.status(201).json(entry);
});

// PUT 请求
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const entry = updateEntry(id, updates);
  res.json(entry);
});

// DELETE 请求
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  deleteEntry(id);
  res.json({ message: "Entry deleted successfully" });
});

module.exports = router;
```

**路由使用**：

```javascript
// 在 app.js 中使用
const entriesRouter = require("./routes/entries");
app.use("/entries", entriesRouter);
```

#### 后端路由特点

**优势**：

- 灵活性高：可以处理任何类型的请求
- 安全性强：可以在服务器端进行验证
- 性能好：可以优化数据库查询
- 可测试性：易于单元测试

**劣势**：

- 需要服务器：必须运行在服务器上
- 复杂性：需要处理业务逻辑
- 延迟：网络请求有延迟

### 路由对比

| 特性         | 前端路由                      | 后端路由                      |
| ------------ | ----------------------------- | ----------------------------- |
| **运行位置** | 浏览器                        | 服务器                        |
| **技术**     | Vue Router、React Router      | Express、Django               |
| **URL 格式** | http://localhost:5173/records | http://localhost:3000/entries |
| **作用**     | 切换页面组件                  | 处理 API 请求                 |
| **刷新页面** | 不需要刷新                    | 可能需要刷新                  |
| **参数获取** | `route.params.id`             | `req.params.id`               |
| **数据来源** | 本地组件                      | 数据库/文件                   |
| **返回内容** | Vue 组件                      | JSON 数据                     |
| **用户体验** | 快速、流畅                    | 依赖网络速度                  |

### 路由配合

#### 请求流程

```
用户操作
    ↓
前端路由（Vue Router）
    ↓
切换页面组件（如：Detail.vue）
    ↓
组件挂载（onMounted）
    ↓
调用后端 API（Axios）
    ↓
后端路由（Express）
    ↓
处理请求
    ↓
返回数据（JSON）
    ↓
前端接收数据
    ↓
渲染页面
```

#### 具体示例

**用户访问记录详情页：**

1. **前端路由**

```javascript
// 用户点击记录卡片
router.push(`/detail/${entryId}`);
```

2. **页面切换**

```vue
// Detail.vue 组件加载
<template>
  <div class="detail-view">
    <div v-if="loading">Loading...</div>
    <div v-else-if="entry">
      {{ entry.title }}
      {{ entry.content }}
    </div>
  </div>
</template>
```

3. **调用后端 API**

```javascript
// Detail.vue
import { entriesApi } from "@/api/entries";

const loadEntry = async () => {
  try {
    loading.value = true;
    const id = route.params.id;
    entry.value = await entriesApi.getById(id);
  } catch (error) {
    console.error("Failed to load entry:", error);
  } finally {
    loading.value = false;
  }
};
```

4. **后端路由处理**

```javascript
// server/routes/entries.js
router.get("/:id", (req, res) => {
  const { userId } = req.query;
  const userFileStore = getUserFileStore(userId);
  const entry = userFileStore.readFile(`entries/${req.params.id}.json`);
  res.json(entry);
});
```

5. **数据返回**

```javascript
// entriesApi.getById
getById(id) {
  const user = getCurrentUser();
  return api.get(`/entries/${id}`, { params: { userId: user.id } });
}
```

---

## 数据交互

### 前端到后端

#### 请求流程

```
前端组件
    ↓
Axios 发送请求
    ↓
HTTP 请求（GET/POST/PUT/DELETE）
    ↓
后端接收请求
    ↓
处理业务逻辑
    ↓
返回响应（JSON）
    ↓
前端接收响应
    ↓
更新界面
```

#### 示例代码

**前端发送请求**：

```javascript
import { entriesApi } from "@/api/entries";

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
```

**后端处理请求**：

```javascript
router.get("/", (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }
    const userFileStore = getUserFileStore(userId);
    const index = userFileStore.readFile("index.json") || [];
    res.json(index.reverse());
  } catch (error) {
    res.status(500).json({ error: "Failed to read entries" });
  }
});
```

### 后端到前端

#### 响应流程

```
后端处理请求
    ↓
查询数据库/文件
    ↓
格式化数据
    ↓
返回响应（JSON）
    ↓
前端接收响应
    ↓
解析数据
    ↓
更新界面
```

#### 示例代码

**后端返回数据**：

```javascript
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

**前端接收数据**：

```javascript
const handleSubmit = async () => {
  try {
    submitting.value = true;
    const images = await uploadImages();
    const payload = {
      ...formData.value,
      images,
    };
    const result = await entriesApi.create(payload);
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

---

## 开发模式

### 前端开发

#### 开发流程

```
编写代码
    ↓
保存文件
    ↓
自动热更新（HMR）
    ↓
浏览器自动刷新
    ↓
查看效果
```

#### 开发工具

- **Vite Dev Server**：提供开发服务器和热更新
- **Vue DevTools**：浏览器插件，调试 Vue 组件
- **浏览器开发者工具**：调试 HTML、CSS、JavaScript

#### 调试技巧

```javascript
// 使用 console.log 调试
console.log("Entries:", entries.value);

// 使用 debugger 断点
debugger;

// 使用 Vue DevTools
// 安装 Vue.js devtools 浏览器扩展
```

### 后端开发

#### 开发流程

```
编写代码
    ↓
保存文件
    ↓
自动重启服务器（nodemon）
    ↓
测试 API
    ↓
查看效果
```

#### 开发工具

- **nodemon**：自动重启服务器
- **Postman**：测试 API 接口
- **curl**：命令行测试工具

#### 调试技巧

```javascript
// 使用 console.log 调试
console.log("Request body:", req.body);
console.log("Response data:", data);

// 使用 debugger 断点
debugger;

// 使用 Postman 测试
// 发送请求到 http://localhost:3000/entries
```

---

## 部署方式

### 前端部署

#### 静态文件部署

**构建**：

```bash
cd client
npm run build
```

**部署**：

- Nginx：配置静态文件服务
- Apache：配置静态文件服务
- Vercel/Netlify：自动化部署

**Nginx 配置示例**：

```nginx
server {
    listen 80;
    server_name example.com;
    root /path/to/client/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### 后端部署

#### 服务器部署

**部署方式**：

- 云服务器：AWS、阿里云、腾讯云
- 容器：Docker、Kubernetes
- PaaS：Heroku、Railway

**PM2 配置示例**：

```javascript
module.exports = {
  apps: [
    {
      name: "dark-diary-server",
      script: "app.js",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
```

---

## 总结

### 前后端区别

| 方面         | 前端                  | 后端                  |
| ------------ | --------------------- | --------------------- |
| **运行位置** | 浏览器                | 服务器                |
| **主要功能** | 用户界面展示          | 业务逻辑处理          |
| **技术**     | Vue、React、Angular   | Node.js、Python、Java |
| **框架**     | Vue.js、React         | Express、Django       |
| **数据存储** | LocalStorage、Session | 数据库、文件          |
| **用户交互** | 直接交互              | 通过 API 交互         |
| **路由**     | 前端路由（页面切换）  | 后端路由（API 处理）  |
| **部署**     | 静态文件              | 服务器应用            |

### 技术栈关系

```
Node.js（运行时）
    ↓
Express（Web 框架）
    ↓
业务逻辑
    ↓
数据存储（JSON 文件）
```

```
浏览器（运行时）
    ↓
Vue.js（前端框架）
    ↓
组件化开发
    ↓
用户界面
```

### 学习建议

**前端学习路径**：

1. HTML/CSS/JavaScript 基础
2. Vue.js 框架学习
3. Vue Router 路由学习
4. Axios HTTP 客户端学习
5. Tailwind CSS 样式学习
6. Chart.js/ECharts 数据可视化学习

**后端学习路径**：

1. Node.js 基础
2. Express 框架学习
3. RESTful API 设计
4. 文件系统操作
5. 安全性学习（CORS、认证）
6. 部署和运维

### 最佳实践

**前端最佳实践**：

- 组件化开发：拆分为可复用的组件
- 状态管理：合理使用 Props/Emits
- 性能优化：懒加载、代码分割
- 用户体验：Loading 状态、错误处理

**后端最佳实践**：

- RESTful 设计：遵循 RESTful API 规范
- 错误处理：统一错误处理机制
- 安全性：输入验证、认证授权
- 日志记录：记录请求和错误

---

## 参考资源

### 前端资源

- [Vue.js 官方文档](https://vuejs.org/)
- [Vue Router 官方文档](https://router.vuejs.org/)
- [Vite 官方文档](https://vitejs.dev/)
- [Tailwind CSS 官方文档](https://tailwindcss.com/)
- [Axios 官方文档](https://axios-http.com/)
- [Chart.js 官方文档](https://www.chartjs.org/)
- [ECharts 官方文档](https://echarts.apache.org/)

### 后端资源

- [Node.js 官方文档](https://nodejs.org/)
- [Express 官方文档](https://expressjs.com/)
- [Multer 官方文档](https://github.com/expressjs/multer)
- [CORS 官方文档](https://github.com/expressjs/cors)
