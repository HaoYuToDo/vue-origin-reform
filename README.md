# vue-origin

这是一个基于 **Vue 3** 和 **Vite** 构建的前端基础工程模版，集成了前端开发中必备的“基础配置六件套”以及 **UnoCSS** 样式体系，旨在提供一个开箱即用、规范统一的开发起点。

## 🚀 核心技术栈

- **框架**: [Vue 3](https://vuejs.org/) (Composition API)
- **构建工具**: [Vite 7](https://vite.dev/)
- **样式引擎**: [UnoCSS](https://unocss.dev/) (高效的原子化 CSS)
- **图标方案**: [UnoCSS Icons](https://unocss.dev/presets/icons) (集成 Ant Design 图标库)

---

## 🛠️ 前端基础配置“六件套”

本项目深度集成了以下工具，确保代码质量与团队协作规范：

### 1. Prettier - 代码格式化

- **配置文件**: [.prettierrc.json](file:///Users/lucas/Documents/wanwan/vue-origin/.prettierrc.json)
- **功能**: 统一团队代码风格（缩进、引号、分号等），支持自动格式化。

### 2. ESLint - 代码质量检查

- **配置文件**: [eslint.config.js](file:///Users/lucas/Documents/wanwan/vue-origin/eslint.config.js)
- **功能**: 使用最新的 Flat Config 模式，集成 Vue 官方规范与 Prettier 冲突检查，自动修复 JS/Vue 代码中的潜在问题。

### 3. Stylelint - 样式规范检查

- **配置文件**: [.stylelintrc.json](file:///Users/lucas/Documents/wanwan/vue-origin/.stylelintrc.json)
- **功能**: 检查 CSS/SCSS/Vue 中的样式代码，确保命名规范与属性顺序，集成 Vue 样式支持。

### 4. Husky - Git Hooks 管理

- **目录**: [.husky/](file:///Users/lucas/Documents/wanwan/vue-origin/.husky/)
- **功能**: 在 Git 操作的关键环节（如提交前、提交消息录入前）触发特定脚本，拦截不合规范的代码。

### 5. lint-staged - 暂存区检查

- **配置项**: `package.json` 中的 `lint-staged` 字段
- **功能**: 每次提交时，仅针对 Git 暂存区的文件运行 Lint 检查，大幅提升提交效率。

### 6. commitlint - 提交信息规范

- **配置文件**: [commitlint.config.js](file:///Users/lucas/Documents/wanwan/vue-origin/commitlint.config.js)
- **功能**: 强制执行 [Conventional Commits](https://www.conventionalcommits.org/) 规范，确保 Git 提交日志清晰可读。
  - **规范示例**: `feat: 新增登录功能` 或 `fix: 修复首页崩溃问题`

---

## 🎨 样式与图标

### UnoCSS

- 使用原子化 CSS，极大地减少了 CSS 体积并提升了开发效率。
- 配置文件: [uno.config.js](file:///Users/lucas/Documents/wanwan/vue-origin/uno.config.js)

### UnoCSS Icons

- 集成了 `@iconify-json/ant-design` 图标库。
- **使用方法**: 直接在 HTML 中使用 `i-ant-design-图标名` 的 class 即可渲染图标。
- **示例**: `<span class="i-ant-design-check-circle-filled" />`

---

## 📦 项目运行

### 环境准备

- 推荐使用 **pnpm** 作为包管理器。
- 推荐使用 **VS Code** 并安装 **Vue - Official** 扩展。

### 安装依赖

```bash
pnpm install
```

### 本地开发

```bash
pnpm dev
```

### 生产构建

```bash
pnpm build
```

### 手动格式化与检查

```bash
# 运行 ESLint 检查并修复
pnpm lint

# 运行 Stylelint 检查并修复
pnpm lint:style

# 运行 Prettier 格式化
pnpm format
```
