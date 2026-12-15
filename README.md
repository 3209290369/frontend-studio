# Frontend Studio

让 Codex 从页面设计走到浏览器验收。适合新建网站、改版现有应用，也适合只排查一个移动端布局问题。

**Frontend Studio** is a Codex skill for designing, building and checking web interfaces. It works on its own, with optional integrations for web platform guidance, visual design and React performance.

## 安装

在 Codex 对话中输入以下内容。

```text
请用 $skill-installer 从 https://github.com/3209290369/frontend-studio 安装仓库根目录的 Skill，命名为 frontend-studio。
```

也可以直接克隆到个人技能目录。以下命令适用于默认安装路径下的 PowerShell 和 Bash。已安装同名技能时，请先检查本地改动。

```sh
git clone https://github.com/3209290369/frontend-studio.git "$HOME/.codex/skills/frontend-studio"
```

如果自定义了 `CODEX_HOME`，请将目标目录改为该目录下的 `skills/frontend-studio`。在新对话中输入 `$frontend-studio` 调用。

## 试一试

```text
$frontend-studio 做一个中文订单后台。支持按订单号筛选、清空和查看详情。
使用样例数据，在手机和桌面浏览器里验证长订单号、金额、无结果状态和弹窗焦点。
```

```text
$frontend-studio 只评审现有商品详情页，列出手机上影响购买的三个问题，给出复现步骤，不改代码。
```

## 工作方式

- [设计决策](references/design.md) 根据主要操作安排信息层级，保留项目已有组件和设计变量。
- [六种视觉方向](references/styles.md) 覆盖业务后台、品牌、商品、分析、创作和预约场景，包含中文排版示例。
- [浏览器验收](references/qa.md) 检查实际交互、窄屏布局、键盘焦点和失败恢复。只有在可用浏览器中执行过的操作才算实测。

个人偏好仅在明确要求时写入 `references/preferences.local.md`，Git 默认忽略该文件。

## 可选配套技能

下列项目独立维护，本仓库不打包它们的代码。可按需安装，使用时遵循各项目的许可与说明。

| 项目 | 用途 |
| --- | --- |
| [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) | 原生组件、CSS 与浏览器兼容性 |
| [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | 视觉方向和版式 |
| [React Best Practices](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) | React 与 Next.js 性能优化 |

## 验证检查器

阅读和使用技能说明无需安装测试依赖。运行回归测试需要 Node.js、Playwright 和本机 Chrome。在仓库根目录执行以下命令。

```sh
npm install --no-save --package-lock=false playwright
node scripts/test-inspect.cjs
```

测试使用离线样例页，在 390、768、1440 像素宽度下检查溢出、金额断行、图片异常、按钮名称、筛选和弹窗焦点。截图保存在系统临时目录。检查器只提供待核实的线索，不能替代真实业务流程测试或完整的无障碍评估。
