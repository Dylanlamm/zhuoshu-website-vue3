# 公司官网

基于 **Vue 3 + Vite** 构建的企业官方网站，展示公司产品服务、解决方案、客户案例及荣誉资质等内容。

## 技术栈

| 技术 | 版本 |
|------|------|
| Vue | ^3.4 |
| Vue Router | ^4.3 |
| Pinia | ^2.1 |
| Vite | ^5.4 |

## 项目结构

```
zhuoshu-website-vue3/
├── public/                  # 静态资源
├── src/
│   ├── assets/              # 样式、图片等资源
│   ├── components/          # 公共组件
│   │   ├── common/          # 通用组件
│   │   └── layout/          # 布局组件
│   ├── composables/         # 组合式函数
│   │   ├── useMagneticHover.js   # 磁吸悬浮效果
│   │   ├── useMouseGlow.js       # 鼠标光晕效果
│   │   ├── useNavbarScroll.js    # 导航栏滚动控制
│   │   ├── useScrollProgress.js  # 页面滚动进度
│   │   └── useScrollReveal.js    # 滚动显示动画
│   ├── router/              # 路由配置
│   ├── stores/              # Pinia 状态管理
│   ├── views/               # 页面视图
│   │   ├── HomeView.vue         # 首页
│   │   ├── ProductsView.vue     # 产品服务
│   │   ├── SolutionsView.vue    # 解决方案
│   │   ├── CasesView.vue        # 客户案例
│   │   ├── AboutView.vue        # 关于我们
│   │   ├── HonorsView.vue       # 荣誉资质
│   │   └── ContactView.vue      # 联系我们
│   ├── App.vue              # 根组件
│   └── main.js              # 入口文件
├── index.html               # HTML 模板
├── vite.config.js           # Vite 配置
└── package.json
```

## 页面路由

| 路径 | 页面 | 标题 |
|------|------|------|
| `/` | 首页 | 首页 — 厦门卓数智联 |
| `/products` | 产品服务 | 产品服务 — 厦门卓数智联 |
| `/solutions` | 解决方案 | 解决方案 — 厦门卓数智联 |
| `/cases` | 客户案例 | 客户案例 — 厦门卓数智联 |
| `/about` | 关于我们 | 关于我们 — 厦门卓数智联 |
| `/honors` | 荣誉资质 | 荣誉资质 — 厦门卓数智联 |
| `/contact` | 联系我们 | 联系我们 — 厦门卓数智联 |

## 快速开始

### 环境要求

- Node.js >= 18
- pnpm（推荐）或 npm

### 安装依赖

```bash
pnpm install
```

### 本地开发

```bash
pnpm dev
```

启动后浏览器自动打开 `http://localhost:3000`。

### 构建生产版本

```bash
pnpm build
```

构建产物输出到 `dist/` 目录。

### 预览生产构建

```bash
pnpm preview
```

### 部署到 GitHub Pages

```bash
pnpm deploy
```

## 路径别名

项目配置了 `@` 别名指向 `src/` 目录：

```js
import MyComponent from '@/components/MyComponent.vue'
```
