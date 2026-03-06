# Dark Diary - 本地暗色日记系统

一个简洁的本地个人记录系统，采用前后端分离架构，不依赖数据库，数据以 JSON 文件形式存储。

## 项目特点

- **无数据库依赖**：所有数据以 JSON 文件形式存储，易于迁移和备份
- **暗色主题 UI**：护眼的暗色调界面，适合长期使用
- **前后端分离**：Vue 3 + Express 架构，代码清晰易维护
- **图片支持**：支持上传和管理图片
- **心情记录**：记录每条记录的心情状态
- **本地运行**：完全在本地运行，数据隐私安全
- **用户系统**：支持多用户注册和登录，数据隔离
- **数据可视化**：提供心情统计、趋势分析等图表展示
- **编辑功能**：支持对已有记录进行编辑修改

## 项目结构

```
NODE/
├── server/              # 后端服务
│   ├── app.js          # 服务入口
│   ├── config.json     # 配置文件
│   ├── routes/         # 路由
│   │   ├── entries.js  # 记录接口
│   │   ├── upload.js   # 图片上传
│   │   └── users.js   # 用户接口
│   ├── utils/          # 工具模块
│   │   ├── fileStore.js # 文件存储
│   │   └── id.js       # ID 生成
│   ├── data/           # 数据目录（按用户隔离）
│   │   ├── {userId}/   # 用户数据目录
│   │   │   ├── entries/ # 记录文件
│   │   │   └── index.json # 索引文件
│   ├── images/         # 图片存储
│   │   └── {userId}/   # 用户图片目录
│   └── users.json     # 用户数据
└── client/             # 前端应用
    ├── src/
    │   ├── views/      # 页面
    │   │   ├── Home.vue      # 主页（数据统计）
    │   │   ├── Records.vue   # 记录列表
    │   │   ├── Detail.vue    # 记录详情
    │   │   ├── Editor.vue    # 编辑/新建
    │   │   └── Login.vue     # 登录/注册
    │   ├── components/ # 组件
    │   │   ├── EntryCard.vue   # 记录卡片
    │   │   ├── MoodSelector.vue # 心情选择器
    │   │   └── MoodTag.vue    # 心情标签
    │   ├── api/        # API 封装
    │   │   ├── entries.js # 记录 API
    │   │   └── users.js   # 用户 API
    │   ├── router/     # 路由配置
    │   │   └── index.js
    │   └── styles/     # 样式
    │       └── main.css
    └── package.json
```

## 快速开始

### 1. 安装依赖

后端依赖：
```bash
cd server
npm install
```

前端依赖：
```bash
cd client
npm install
```

### 2. 启动服务

启动后端服务（端口 3000）：
```bash
cd server
npm start
```

启动前端开发服务器（端口 5173）：
```bash
cd client
npm run dev
```

### 3. 访问应用

在浏览器中打开：http://localhost:5173

首次访问需要注册账号。

## 功能说明

### 用户系统
- 用户注册
- 用户登录
- 退出登录
- 数据隔离（每个用户的数据独立存储）

### 记录类型
- 笔记 (Note)
- 想法 (Thought)
- 心情 (Mood)
- 创意 (Idea)

### 心情标签
- 开心 (Happy)
- 平静 (Calm)
- 难过 (Sad)
- 兴奋 (Excited)
- 疲惫 (Tired)

### 数据统计
- 总记录数统计
- 心情分布统计
- 每周趋势分析
- 日历热力图

### 记录管理
- 创建新记录
- 查看记录详情
- 编辑已有记录
- 删除记录
- 图片上传和管理

## API 接口

### 用户相关
- `POST /users/register` - 用户注册
- `POST /users/login` - 用户登录

### 记录相关
- `GET /entries?userId={userId}` - 获取记录列表
- `GET /entries/:id?userId={userId}` - 获取记录详情
- `POST /entries` - 创建新记录
- `PUT /entries/:id` - 更新记录
- `DELETE /entries/:id?userId={userId}` - 删除记录

### 图片相关
- `POST /upload` - 上传图片
- `GET /images/:path` - 获取图片

## 数据存储

### 用户数据隔离
每个用户的数据存储在独立的目录中：
```
server/data/{userId}/
├── entries/          # 记录文件
│   └── {id}.json   # 单条记录
└── index.json        # 索引文件
```

### 记录文件格式
每条记录保存为独立的 JSON 文件：
```json
{
  "id": "20260118-001",
  "userId": "user123",
  "date": "2026-01-18",
  "type": "thought",
  "title": "凌晨的想法",
  "content": "有些想法不适合发出来，但值得被记住。",
  "images": ["2026/img_001.png"],
  "mood": "calm",
  "created_at": "2026-01-18T01:23:45",
  "updated_at": "2026-01-19T10:30:00"
}
```

### 索引文件
每个用户的 index.json 存储该用户所有记录的索引信息，用于快速列表展示。

## 技术栈

### 前端
- **Vue 3** - 渐进式 JavaScript 框架
  - Composition API
  - 响应式数据绑定
- **Vite** - 下一代前端构建工具
  - 快速热更新
  - 优化的生产构建
- **Vue Router 4** - Vue.js 官方路由
  - 动态路由
  - 路由守卫
- **Axios** - HTTP 客户端
  - Promise 支持
  - 请求/响应拦截
- **Tailwind CSS** - 实用优先的 CSS 框架
  - 响应式设计
  - 暗色主题支持
- **Element Plus** - Vue 3 组件库
  - 日期选择器
  - 下拉选择框
- **Chart.js** - 灵活的图表库
  - 心情统计图表
- **ECharts** - 百度开源可视化库
  - 每周趋势图
  - 日历热力图
- **Lottie-web** - 动画库
  - 保存成功动画
- **Vue Chart.js** - Chart.js 的 Vue 封装

### 后端
- **Node.js** - JavaScript 运行时环境
- **Express** - Web 应用框架
  - RESTful API
  - 中间件支持
- **CORS** - 跨域资源共享
  - 前后端分离支持
- **Multer** - 文件上传中间件
  - 图片上传处理

### 数据存储
- **JSON 文件** - 轻量级数据存储
  - 无数据库依赖
  - 易于迁移和备份

## 配置

后端配置文件：`server/config.json`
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

## 数据备份

由于数据以文件形式存储，可以直接复制 `server/data` 和 `server/images` 目录进行备份。

建议：
- 定期备份数据目录
- 使用版本控制管理代码（数据目录已通过 .gitignore 排除）
- 备份前停止服务器

## 未来扩展

- 使用 SQLite 替换 JSON（接口不变）
- 用 Electron 打包为桌面应用
- 增加全文搜索功能
- 增加标签系统
- 数据导出功能（Markdown、PDF）
- 支持数据云同步
- 添加主题切换功能

## 注意事项

- 图片上传限制：10MB
- 支持的图片格式：JPEG, PNG, GIF, WebP
- 建议定期备份数据目录
- 用户数据已通过 .gitignore 排除，不会被提交到代码仓库
- 编辑记录会更新原记录，不会创建新文件

## 开发说明

### 前端开发
```bash
cd client
npm run dev    # 启动开发服务器
npm run build  # 构建生产版本
```

### 后端开发
```bash
cd server
npm start      # 启动服务器
```

### 端口说明
- 前端：http://localhost:5173
- 后端：http://localhost:3000
- 图片访问：http://localhost:3000/images/:path

## 许可证

MIT
