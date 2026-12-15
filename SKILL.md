---
name: frontend-studio
description: 跨设计和工程的前端交付入口。用于新建网页、Web 应用、中文管理后台、整体改版、响应式适配与浏览器验收。Build, redesign or verify a complete web UI. For focused design, platform or React reviews use the matching specialist.
---

# Frontend Studio

先辨别交付范围。只要方案时提供具体布局和交互决策，只要评审时按影响列出可复现的问题，要求实现时直接改项目并验收。小修复保留周边界面和既有行为。用户明确要求、参考图和仓库约束优先于默认偏好。

## 选择工作方式

从当前路由、组件、设计变量、依赖和已有测试判断技术栈。已有页面先复现或看截图。用一句话明确用户要完成的动作和成功标志。按任务选取下列内容，可组合，避免整套加载。下列外部技能均可选。先确认当前环境已提供，再读取对应入口。相对路径以本目录为基准，安装位置不同时使用技能目录提供的路径。没有外部技能时直接使用内置设计与验收规范、项目约定及平台文档。已读取的入口、规则与同一问题的指南在本次任务内复用。仅评审时不改代码，仅讨论视觉时跳过技术检索和构建。

- 涉及 HTML、CSS 或客户端 JS，先读 `../modern-web-guidance/SKILL.md`，按其本地命令检索当前问题。结合项目浏览器范围选择可用方案，确保不支持增强功能时主流程可用。
- 新建或重塑视觉时读 `references/design.md`、可选的 `references/preferences.local.md`（存在时） 和 `../frontend-design/SKILL.md`。方向不明确时用 `references/styles.md` 对照真实内容选择一种方向。局部修复沿用项目组件与布局。复刻参考时按结构、比例、字形和素材逐项对照。
- 涉及 React 或 Next.js 组件实现、代码评审与性能工作读 `../vercel-react-best-practices/SKILL.md`，只打开相关规则。按实际框架版本与路由模式判断。Vue、原生页面沿用原栈。性能优化先定位等待、资源或渲染瓶颈，再用同一操作前后比较。
- 专项动效、无障碍或复杂交互需要额外指导时，按当前技能目录选用 `ecc:motion-patterns`、`ecc:frontend-a11y` 或 `ecc:browser-qa`。配套技能缺失时沿用仓库规范与平台文档，指出影响验收的缺口。

## 实现与验收

先贯通核心路径，从触发动作到用户看见结果。复用已有数据层，覆盖相关加载、空结果、失败重试、重复提交和返回状态。原型使用明确的样例数据，说明模拟边界。无接口时不伪造保存成功、交易完成或第三方背书。

实际改动 UI 后按 `references/qa.md` 用浏览器检查，必要时运行 `scripts/inspect-ui.js`。修复可复现的问题并复测受影响路径，达到任务要求后停止。交付时简述结果、验证过的操作、关键假设及未验证项。仅在用户明确要求记住偏好时创建或更新 `references/preferences.local.md`。记录适用场景与选择，不写客户资料。该文件仅供本机使用。
