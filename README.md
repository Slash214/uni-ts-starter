# uni-ts-starter

uni-app 3 + **TypeScript** + Vue 3 + Vite + Pinia 的小程序启动模板，克隆后即可开发。

> **拉仓库前请先确认栈**  
> - **本仓库 = TypeScript 版**（含类型检查）。  
> - 需要 **JavaScript** 版请克隆姊妹仓 **`uni-js-starter`**，不要克隆本仓后再手改删 TS。  
> - 详细对照见 [docs/choose-version.md](./docs/choose-version.md)。

## 快速开始

```bash
git clone https://github.com/Slash214/uni-ts-starter.git my-app
cd my-app
npm install
npm run dev:mp-weixin
```

使用 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html) 导入项目下的 `dist/dev/mp-weixin` 目录（以官方文档为准）。

## 文档

| 文件 | 说明 |
|------|------|
| [docs/choose-version.md](./docs/choose-version.md) | **先读**：选 TS 还是 JS、克隆命令与自检 |
| [docs/publish-to-github.md](./docs/publish-to-github.md) | 维护者：用 `gh` 创建远端并首次推送 |
| [docs/start.md](./docs/start.md) | 目录约定、技术栈、协作说明 |
| [docs/mattpocock-skills.md](./docs/mattpocock-skills.md) | 与 [mattpocock/skills](https://github.com/mattpocock/skills) 的配合方式 |
| [AGENTS.md](./AGENTS.md) | Cursor / 其它 Agent 的根说明 |
| [CONTEXT.md](./CONTEXT.md) | 领域词汇（随项目补充） |

## 基底说明

本仓库由官方模板 [dcloudio/uni-preset-vue](https://github.com/dcloudio/uni-preset-vue) 的 `vite-ts` 分支生成，并增加了 Pinia、`api/`、`composables/`、`docs/agents/` 等与工程化相关的默认结构。

## 姊妹仓库（JavaScript）

需要 **纯 JS** 时克隆 **`uni-js-starter`**（与本文档中的 `OWNER` 占位符用法相同）。
