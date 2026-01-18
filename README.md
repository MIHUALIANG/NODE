# Dark Diary - 本地暗色日记系统

一个简洁的本地个人记录系统，采用前后端分离架构，不依赖数据库，数据以 JSON 文件形式存储。

## 项目特点

- **无数据库依赖**：所有数据以 JSON 文件形式存储，易于迁移和备份
- **暗色主题 UI**：护眼的暗色调界面，适合长期使用
- **前后端分离**：Vue 3 + Express 架构，代码清晰易维护
- **图片支持**：支持上传和管理图片
- **心情记录**：记录每条记录的心情状态
- **本地运行**：完全在本地运行，数据隐私安全

## 项目结构

```
NODE/
├── server/              # 后端服务
│   ├── app.js          # 服务入口
│   ├── config.json     # 配置文件
│   ├── routes/         # 路由
│   │   ├── entries.js  # 记录接口
│   │   └── upload.js   # 图片上传
│   ├── utils/          # 工具模块
│   │   ├── fileStore.js # 文件存储
│   │   └── id.js       # ID 生成
│   ├── data/           # 数据目录
│   │   ├── entries/    # 记录文件
│   │   └── index.json  # 索引文件
│   └── images/         # 图片存储
└── client/             # 前端应用
    ├── src/
    │   ├── views/      # 页面
    │   ├── components/ # 组件
    │   ├── api/        # API 封装
    │   └── styles/     # 样式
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

## 功能说明

### 记录类型
- 笔记
- 想法
- 心情
- 创意

### 心情标签
- 开心
- 平静
- 难过
- 兴奋
- 疲惫

### API 接口

#### 记录相关
- `GET /entries` - 获取记录列表
- `GET /entries/:id` - 获取记录详情
- `POST /entries` - 创建新记录
- `DELETE /entries/:id` - 删除记录

#### 图片相关
- `POST /upload` - 上传图片
- `GET /images/:path` - 获取图片

## 数据存储

### 记录文件格式
每条记录保存为独立的 JSON 文件：
```json
{
  "id": "20260118-001",
  "date": "2026-01-18",
  "type": "thought",
  "title": "凌晨的想法",
  "content": "有些想法不适合发出来，但值得被记住。",
  "images": ["2026/img_001.png"],
  "mood": "calm",
  "created_at": "2026-01-18T01:23:45"
}
```

### 索引文件
index.json 存储所有记录的索引信息，用于快速列表展示。

## 技术栈

### 后端
- Node.js
- Express
- Multer (文件上传)

### 前端
- Vue 3
- Vite
- Vue Router
- Axios
- Tailwind CSS

## 配置

后端配置文件：`server/config.json`
```json
{
  "port": 3000,
  "dataPath": "./data",
  "entriesPath": "./data/entries",
  "indexPath": "./data/index.json",
  "imagesPath": "./images"
}
```

## 数据备份

由于数据以文件形式存储，可以直接复制 `server/data` 和 `server/images` 目录进行备份。

## 未来扩展

- 使用 SQLite 替换 JSON（接口不变）
- 用 Electron 打包为桌面应用
- 增加全文搜索功能
- 增加标签系统
- 数据导出功能

## 注意事项

- 图片上传限制：10MB
- 支持的图片格式：JPEG, PNG, GIF, WebP
- 建议定期备份数据目录
