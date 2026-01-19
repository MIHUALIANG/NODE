# 软拟物金融 Dashboard UI 设计规范

## 一、整体设计风格定位（设计灵魂）

### 核心风格
**轻拟物 + 极简现代 + 柔和金融感（Soft Finance Dashboard）**

### 关键词（必须全部满足）
- ✅ 浅色系为主（Warm Light Theme）
- ✅ 低对比度、不刺眼
- ✅ 大留白 + 卡片化布局
- ✅ 圆角、大阴影但极轻
- ✅ 视觉重心偏中上
- ✅ 偏"Mac / iPad Pro / 高端 SaaS 产品"气质
- ⚠️ 不是 Material Design
- ⚠️ 不是扁平化极简
- ✅ 是「轻拟物 + 卡片层次」

---

## 二、整体布局结构（布局骨架）

### 1️⃣ 页面级结构

```
┌──────────────────────────────────────┐
│ 顶部 Header（欢迎语 + 搜索 + 通知）   │
├───────┬───────────────────────────────┤
│ 左侧  │ 主内容区（多卡片栅格）        │
│ 导航  │                               │
│ 栏    │                               │
└───────┴───────────────────────────────┘
```

### 2️⃣ 左侧导航栏（Side Navigation）

#### 设计细节
- **固定宽度**，深色（深灰偏黑）
- 与主内容形成强对比
- **图标为主**，无文字
- 当前激活图标有高亮/浅色背景

#### 图标风格
- **线性 + 微填充**（非粗线）
- 尺寸与风格建议：
  - 宽度：64–72px
  - 背景色：#1F1F1F ～ #262626
  - 图标颜色：#9AA0A6
  - 激活态：白色或浅灰 + 圆形底

---

## 三、颜色体系（极其关键）

### 🎨 主色调结构

#### 角色颜色倾向

**页面背景**
- 米白 / 浅暖灰（非纯白）

**主卡片**
- 白色

**强调色**
- 柔和蓝（偏灰蓝）

**辅助色**
- 柔和黄

**成功/进度**
- 蓝 + 黄渐变

**文字主色**
- 深灰（非纯黑）

#### 示例色值（可直接用）

```css
:root {
  --bg-main: #F5F6F4;
  --bg-sidebar: #1F1F1F;
  --card-bg: #FFFFFF;
  --primary-blue: #8FAADC;
  --primary-blue-dark: #7A9BC7;
  --accent-yellow: #F1D58A;
  --text-main: #2E2E2E;
  --text-secondary: #8B8B8B;
  --text-tertiary: #B8B8B8;
  --border-light: #E8E8E8;
  --shadow-card: rgba(0, 0, 0, 0.04);
  --shadow-hover: rgba(0, 0, 0, 0.08);
}
```

⚠️ **所有颜色都"加灰"**
👉 这是高级感的核心

---

## 四、卡片设计（复刻的核心）

### 1️⃣ 卡片通用规范

```css
.card {
  border-radius: 16–24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
  padding: 24–32px;
  margin-bottom: 24px;
}
```

**❗ 卡片不是"漂浮感强"，而是轻抬起**

### 2️⃣ 余额统计卡（Balance Statistics）

#### 设计特点
- **左文右图**（或下图）
- 数字极大、醒目
- 图表是圆角柱状图
- 无坐标轴，无网格线

#### 字体层级
- **金额**：32–40px，SemiBold
- **标签文字**：12–14px，灰色

### 3️⃣ 银行卡 UI（拟物但克制）

这是设计亮点之一。

#### 关键点
- 真实银行卡比例
- 渐变蓝色背景
- 圆角：20–24px
- 无复杂纹理
- 卡号用「点点 + 后四位」：`● ● ● ● ● 2734`
- Logo（Visa / Master）放右下角
- 用户名左下
- 有轻微高光渐变

---

## 五、字体系统（非常重要）

### 字体风格
- **无衬线**
- 偏 Inter / SF Pro / Poppins
- **字重层次明显**

### 字号体系

| 用途 | 字号 | 字重 |
|------|------|------|
| 页面欢迎语 | 28–32px | SemiBold |
| 卡片主数字 | 32–40px | SemiBold |
| 模块标题 | 16–18px | Medium |
| 正文 | 14–15px | Regular |
| 辅助说明 | 12px | Regular |

⚠️ **行高充足**，整体"呼吸感强"

---

## 六、图表与数据可视化风格

### 共性原则
- **极简**
- **不展示坐标轴**
- **不强调精确值**
- 更偏"趋势感"
- **进度条 / 圆弧**
- **圆角**
- **粗度适中**
- **颜色渐变而非纯色**

### 图表样式示例

```css
.chart-bar {
  border-radius: 8px;
  background: linear-gradient(180deg, var(--primary-blue), var(--primary-blue-dark));
  opacity: 0.9;
}

.chart-progress {
  border-radius: 12px;
  background: linear-gradient(90deg, var(--primary-blue), var(--accent-yellow));
}
```

---

## 七、交互与动效（隐性但重要）

### 如果复刻到位，必须有

#### Hover 效果
```css
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

#### 点击效果
```css
.button:active {
  transform: scale(0.98);
  transition: transform 0.1s ease-out;
}
```

#### 图表加载
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.chart-animate {
  animation: fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
```

#### 数字变化
```css
@keyframes countUp {
  0% { opacity: 0.5; }
  100% { opacity: 1; }
}

.number-animate {
  animation: countUp 0.3s ease-out;
}
```

👉 **整体动效慢、稳、不跳**

---

## 八、整体气质总结（给别人看的"一句话版本"）

这是一个 **偏 iPad / Mac 风格的浅色金融 Dashboard UI**，采用：
- 大留白
- 卡片化布局
- 柔和配色
- 轻拟物设计

**强调**：
- 视觉舒适
- 信息层级清晰
- 数据趋势感而非密度

**非 Material**，**非纯扁平**，追求「**高级 SaaS 产品感**」。

---

## 九、Tailwind CSS 配置示例

```javascript
// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        // 主色调
        bg: {
          main: '#F5F6F4',
          sidebar: '#1F1F1F',
          card: '#FFFFFF',
        },
        primary: {
          blue: '#8FAADC',
          'blue-dark': '#7A9BC7',
        },
        accent: {
          yellow: '#F1D58A',
        },
        text: {
          main: '#2E2E2E',
          secondary: '#8B8B8B',
          tertiary: '#B8B8B8',
        },
        border: {
          light: '#E8E8E8',
        },
      },
      borderRadius: {
        'card': '16px',
        'card-lg': '24px',
      },
      boxShadow: {
        'card': '0 8px 24px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 12px 32px rgba(0, 0, 0, 0.08)',
      },
      fontSize: {
        'welcome': ['28px', '32px'],
        'number': ['32px', '40px'],
        'title': ['16px', '18px'],
        'body': ['14px', '15px'],
        'caption': '12px'],
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
}
```

---

## 十、Vue 组件实现示例

### 侧边栏组件

```vue
<template>
  <aside class="sidebar">
    <nav class="sidebar-nav">
      <router-link 
        v-for="item in navItems" 
        :key="item.id"
        :to="item.path"
        class="nav-item"
        :class="{ 'nav-item--active': isActive(item.path) }"
      >
        <component :is="item.icon" class="nav-icon" />
      </router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 72px;
  background: #1F1F1F;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
}

.nav-item {
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9AA0A6;
  transition: all 0.3s ease;
}

.nav-item--active {
  background: rgba(255, 255, 255, 0.1);
  color: #FFFFFF;
}

.nav-icon {
  width: 28px;
  height: 28px;
}
</style>
```

### 卡片组件

```vue
<template>
  <div class="card">
    <div class="card-header">
      <h3 class="card-title">{{ title }}</h3>
      <span class="card-badge">{{ badge }}</span>
    </div>
    <div class="card-content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.card {
  background: #FFFFFF;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
  padding: 24px;
  margin-bottom: 24px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #2E2E2E;
  margin-bottom: 8px;
}

.card-badge {
  font-size: 12px;
  color: #8B8B8B;
  background: #F5F6F4;
  padding: 4px 8px;
  border-radius: 6px;
}
</style>
```

### 数字显示组件

```vue
<template>
  <div class="number-display">
    <div class="number-label">{{ label }}</div>
    <div class="number-value" :class="{ 'number-animate': animate }">
      {{ formattedValue }}
    </div>
    <div v-if="trend" class="number-trend" :class="trendClass">
      <component :is="trendIcon" />
      <span>{{ trend }}</span>
    </div>
  </div>
</template>

<style scoped>
.number-display {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.number-label {
  font-size: 14px;
  color: #8B8B8B;
  font-weight: 500;
}

.number-value {
  font-size: 40px;
  font-weight: 600;
  color: #2E2E2E;
  line-height: 1.2;
}

.number-animate {
  animation: countUp 0.3s ease-out;
}

.number-trend {
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.number-trend--up {
  color: #8FAADC;
}

.number-trend--down {
  color: #F1D58A;
}
</style>
```

---

## 十一、图标库推荐

### 推荐图标库
- **Heroicons** - 线性风格，符合设计要求
- **Phosphor Icons** - 多种粗细，支持线性
- **Tabler Icons** - 简洁线性风格

### 图标使用原则
- 优先使用线性图标
- 填充仅用于强调状态
- 保持一致的线条粗细（1.5-2px）
- 图标尺寸：20-24px（小）、28-32px（中）、40-48px（大）

---

## 十二、响应式设计

### 断点系统

```css
/* Mobile First */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
```

### 响应式策略
- **移动端**：隐藏侧边栏，使用底部导航或汉堡菜单
- **平板**：侧边栏可收起
- **桌面**：完整侧边栏 + 主内容区

---

## 十三、可访问性

### 颜色对比度
- 文字与背景对比度至少 4.5:1
- 交互元素对比度至少 3:1

### 键盘导航
- 所有交互元素可通过 Tab 键访问
- 焦点状态清晰可见

### 屏幕阅读器
- 语义化 HTML 标签
- 图标添加 aria-label
- 表单元素关联 label

---

## 十四、设计检查清单

在开发前，请确认以下项目：

### 视觉
- [ ] 所有颜色都加灰，无纯色
- [ ] 卡片阴影轻柔，不漂浮
- [ ] 圆角在 16-24px 范围内
- [ ] 字重层次清晰
- [ ] 行高充足（1.4-1.6）

### 交互
- [ ] Hover 效果平滑（0.3s）
- [ ] 点击有反馈（scale 0.98）
- [ ] 图表有加载动画
- [ ] 数字变化有过渡

### 布局
- [ ] 大留白，不拥挤
- [ ] 卡片间距统一（24px）
- [ ] 视觉重心偏上
- [ ] 信息层级清晰

### 组件
- [ ] 侧边栏固定宽度 72px
- [ ] 卡片内边距 24-32px
- [ ] 图标线性风格
- [ ] 无坐标轴、无网格线

---

## 十五、Figma 设计文件结构建议

```
📁 Design System
├── 📁 Colors
│   ├── Primary
│   ├── Secondary
│   └── Gradients
├── 📁 Typography
│   ├── Font Families
│   └── Font Sizes
├── 📁 Components
│   ├── Cards
│   ├── Buttons
│   ├── Forms
│   └── Charts
├── 📁 Icons
│   └── Icon Set
└── 📁 Templates
    ├── Dashboard
    ├── Settings
    └── Profile
```

---

## 十六、暗色版本适配

如需暗色版本，请遵循以下原则：

### 颜色映射
```css
[data-theme="dark"] {
  --bg-main: #1A1A1A;
  --bg-sidebar: #121212;
  --card-bg: #1E1E1E;
  --text-main: #E8E8E8;
  --text-secondary: #A0A0A0;
  --border-light: #2A2A2A;
  --shadow-card: rgba(0, 0, 0, 0.2);
}
```

### 保持不变
- 圆角大小
- 阴影柔和度
- 间距系统
- 字体层级

---

## 十七、常见错误避免

❌ **不要做**
- 纯 Material Design 风格
- 过度扁平化
- 高对比度、刺眼颜色
- 小圆角（< 12px）
- 重阴影（漂浮感强）
- 复杂纹理和渐变
- 粗线条图标
- 坐标轴和网格线

✅ **应该做**
- 轻拟物效果
- 柔和配色
- 大留白
- 清晰的信息层级
- 流畅的微交互
- 数据趋势可视化

---

## 十八、实现优先级

### P0 - 必须实现
1. 颜色系统
2. 字体系统
3. 卡片基础样式
4. 侧边栏布局

### P1 - 高优先级
1. 数字显示组件
2. 图表样式
3. 交互动效

### P2 - 中优先级
1. 响应式适配
2. 可访问性优化
3. 暗色主题

---

## 总结

这是一个**高度可复刻**的设计系统，核心在于：

1. **颜色加灰** - 所有颜色都带有灰度
2. **轻拟物** - 柔和的立体感，不扁平
3. **大留白** - 给内容呼吸空间
4. **卡片层次** - 通过阴影和间距建立层级
5. **柔和交互** - 微妙的动效，不突兀

遵循这套规范，任何前端/UI设计师都能做出高度一致的界面。
