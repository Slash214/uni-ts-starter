# MiniApp-TS-Kit（`uni-ts-starter`）

> 给人看的入口：`README.md`。本文档侧重 **目录约定 + AI/协作**，与 `AGENTS.md`、`CONTEXT.md`、`docs/mattpocock-skills.md` 一起使用。

**拉错语言栈？** 请先阅读 [选择 TS 或 JS 版本](./choose-version.md)。

## 项目概览

**uni-app 3 小程序启动模板**：TypeScript + Composition API + Pinia + Vite，适合外包/多页小程序。逻辑与 UI 分层，默认以**微信小程序**为主要宿主（可在 `manifest.json` 与各端 `dev:mp-*` 脚本中扩展 H5 / 微信 / QQ / 支付宝等）。

## 技术栈

- 框架：uni-app 3、Vue 3 Composition API
- 语言：TypeScript（`npm run type-check`）
- 状态：Pinia（`src/store/`）
- 构建：Vite + `@dcloudio/vite-plugin-uni`
- 样式：Vue SFC `scoped` + `src/uni.scss`；可按需使用 SCSS

## 目录结构（`src/`）

```
src/
├── pages/          # 页面，每页一目录
├── components/     # 公共 UI
├── composables/    # 可复用逻辑（hooks）
├── store/          # Pinia
├── api/            # 请求封装；按业务可再拆 api/modules/
├── utils/          # 与业务无关的工具
├── types/          # TS 类型（如 ApiEnvelope）
├── assets/         # 静态资源（非 tabBar 可用 import；tabBar 等见官方说明）
├── env/            # 业务侧常量/映射（与根目录 .env 区分，见 env/README.md）
├── App.vue
├── pages.json
├── manifest.json
└── main.ts
```

## 环境与配置

| 用途 | 位置 |
|------|------|
| Vite 构建期变量 | 仓库根目录 `.env`、`.env.development`、`.env.production` |
| 小程序 AppID 等 | `src/manifest.json` |
| 页面路由与窗口表现 | `src/pages.json` |

## 使用说明（协作 / AI）

1. **新页面**：在 `pages/` 建目录并在 `pages.json` 注册；逻辑优先用 `composables/`，UI 拆 `components/`。
2. **接口**：通过 `api/request.ts` 发起请求；响应类型可配合 `types/api.ts` 中的 `ApiEnvelope<T>`。
3. **状态**：按域拆分 `store/*.ts`，页面内 `storeToRefs` 解构保持响应式。
4. **工程化习惯**：安装并配合 [mattpocock/skills](https://github.com/mattpocock/skills)（见 `docs/mattpocock-skills.md`）；重大决策写入 `docs/adr/`。

## 常用脚本

- `npm run dev:mp-weixin` — 微信小程序开发
- `npm run dev:h5` — H5
- `npm run build:mp-weixin` — 微信小程序构建
- `npm run type-check` — TypeScript 检查

## 目标

- 可复用的外包小程序底座
- 多人协作、长期可维护
- Cursor / 其它 Agent 能根据目录与 `CONTEXT.md` 稳定生成或修改代码
