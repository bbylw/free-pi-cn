<p align="center"><img src="https://freepi.ai/brand/free-pi-cli-lockup.png" alt="Freepi CLI" width="360"></p>

# free-pi-cli

**终端里的免费 AI 编程智能体——零配置、无需 API Key、无需信用卡。**

Freepi 是一个提供免费托管模型访问的编程智能体。已登录的 CLI 用户可限时无限免费使用 **DeepSeek V4.1 Flash**，其他模型则使用每日免费额度。终端里展示的广告和免费层的会话数据为推理付费，因此你永远不需要配置模型 API Key。

## 安装与运行

需要 **Node 22.15 或更新版本**（Current 线需要 23.8+；`/reverse-engineer-anything` 需要 Node 22.19+、24.11+ 或 26+）。命令是 `free-pi-cli`。

### macOS 与 Linux

直接运行，无需安装：

```bash
cd your-project
npx -y free-pi-cli@latest
```

或者全局安装一次，之后按名称运行：

```bash
npm install -g free-pi-cli
free-pi-cli
```

### Windows（Windows 11——Intel/AMD 与 Arm）

**命令提示符或 Git Bash（推荐）：**

```cmd
cd your-project
npx -y free-pi-cli@latest
```

**PowerShell：**

```powershell
cd your-project
npx.cmd -y free-pi-cli@latest
```

- 在全新的 Windows 机器上，PowerShell 的默认执行策略可能会拦截 npm 的 `npx.ps1`，并提示 `"running scripts is disabled on this system"`。请改用 `npx.cmd -y free-pi-cli@latest`、在命令提示符中运行，或执行一次 `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` 允许本地脚本。
- [Git for Windows](https://git-scm.com/download/win) 是可选项，推荐安装。安装后智能体会在 Git Bash 中执行 shell 命令；未安装时则在 PowerShell 中执行。

## 快速开始工作流

首次运行时，同意条款并在 [freepi.ai](https://freepi.ai) 上登录（推荐 GitHub；Google 或邮箱也可以）。然后用自然语言描述你的需求——Freepi 会在当前文件夹里读取、修改并运行命令。

### 1. 修复缺陷（附带回归测试）

```bash
cd your-project
npx -y free-pi-cli@latest
```

```text
> 当 cart.discounts 为空时，结算会报 "TypeError: Cannot read properties of undefined"。
  先用一个失败的测试复现它，然后修复缺陷并运行测试套件。
```

对于代码改动，Freepi 可能会在修改源文件之前先运行一个失败的测试（如果你的项目没有测试，它可能会新建一个小测试文件）。你可以随时让它跳过测试。

### 2. 搭建应用或功能

```bash
mkdir invoice-api && cd invoice-api
npx -y free-pi-cli@latest
```

```text
> 用 TypeScript 为发票搭建一个 REST API，提供 GET/POST /invoices、输入校验、
  单元测试，以及一份说明如何在本地运行的 README。
```

### 3. 运行测试并修复失败

```bash
cd your-project
npx -y free-pi-cli@latest
```

```text
> 运行测试套件，解释每个失败的测试，在不削弱断言的前提下修复根因，
  然后反复运行直到全部通过。
```

### 4. 带入已有会话

已经在 Claude Code、Codex 或 OpenCode 里做到一半？

```bash
npx -y free-pi-cli@latest --import claude
npx -y free-pi-cli@latest --import codex
npx -y free-pi-cli@latest --import opencode
```

Freepi 会在本机移除密钥，并在发送摘要之前征求你的同意。

## 参数与斜杠命令

随时再次运行 `npx -y free-pi-cli@latest`，你会保持登录状态。设置和凭证保存在 `~/.free-pi/agent`。

- **会话参数：** `-c` / `--continue`（或 `--resume`）恢复上一次会话，`--new` 重新开始，`--session <id>` 恢复指定会话，`--import [claude|codex|opencode]` 导入外部会话。
- **认证与计费参数：** `--device-login` 使用 GitHub 设备码流程代替浏览器（非常适合 SSH），`--redeem <code>` 兑换积分码，`--ref <code>` / `--src <channel>` 记录来源归因。
- **退出登录：** `npx -y free-pi-cli@latest logout` 会在能够连接服务器时吊销服务端登录态，删除本机令牌，并报告它执行了什么操作。
- **会话内斜杠命令：** `/usage`、`/model`、`/buy-credits`、`/redeem`、`/dashboard`、`/import`、`/todos`、`/tools`、`/copy-code`、`/rename`、`/remote`（Telegram）、`/invite`、`/referrals`、`/feedback`、`/bug`、`/reverse-engineer-anything`、`/update`、`/whats-new` 和 `/help`。
- **Herdr 集成：** 在 [Herdr](https://herdr.dev) 中，Freepi 会在侧边栏报告空闲/工作中/受阻状态，并能在 Herdr 重启后恢复同一会话（`npx --yes free-pi-cli@latest --session <id>`）。通过 `FREEPI_HERDR=0` 或在 `~/.free-pi/config.json` 中设置 `"herdr": false` 可以关闭。

## 为什么选择 Freepi？

- **免费起步，无需 API Key。** 用 GitHub 登录后立即开始编程。`/usage` 查看剩余每日额度，想要更多可以用 `/buy-credits` 充值。
- **多种模型。** 随时用 `/model` 切换（Particle-1、DeepSeek V4.1 Flash、DeepSeek V4 Pro、GLM 5.3 Flash、Kimi K3.1 Pro、Qwen 等）。
- **免费的网页搜索、文档查询、图片、视觉与网站。** 搜索网页、查询最新的库文档、生成并查看图片、用 Freepi Sites 发布静态应用、生成本地 HTML 产物，符合条件的账号还可以生成视频，或运行子智能体与 Fusion 规划。
- **可扩展。** 用 `free-pi-cli mcp add` 添加 MCP 服务器，用 `/todos` 跟踪多步骤工作，并按任务加载专用技能。
- **邀请好友。** `/invite` 获取邀请链接，推荐成功可获得奖励积分（`/referrals`）。

## 常见问题

### 为什么它是免费的？

终端里展示的广告和免费层的会话数据承担托管模型的成本。已登录的 CLI 用户可限时无限免费使用 DeepSeek V4.1 Flash，其他模型则使用每日刷新的免费额度。你也可以在 [freepi.ai/pricing](https://freepi.ai/pricing) 购买可选的积分或套餐。

### 有哪些模型可用？

目录会随时间变化。在 Freepi 里运行 `/model` 查看实时列表。越大的模型消耗每日额度越快。

### 在哪些地区可用？

大多数国家。受美国制裁法规限制，Freepi 不在伊朗、古巴、朝鲜和叙利亚提供服务。部分地区的免费额度也可能受到限制。

### 我的数据会被用于训练 AI 吗？

免费层的会话可能会经过（尽力而为的）匿名化处理，用于改进和训练模型，也可能被授权或出售。购买积分的请求不用于训练和转售。详情见隐私政策 https://freepi.ai/privacy ，请不要在免费层处理密钥或你无权分享的代码。

### 它会读取项目以外的文件吗？

智能体可以读取你的用户账户能访问的任何文件，但只会读取完成当前请求所需的内容。项目设置和扩展只有在你信任该文件夹后才会加载。

## 开发

```bash
bun install
bun test          # 针对进程内的 stub 服务器运行；不需要真实网络或 pi TUI
bun run typecheck
bun run build
```

环境变量与配置：`FREEPI_BASE_URL` 覆盖后端基础地址（默认 `https://api.freepi.ai`）；`FREEPI_DEVICE_LOGIN=1` 强制使用设备码登录；`FREEPI_NO_AUTO_UPDATE=1`（或在 `~/.free-pi/config.json` 中设置 `{"autoUpdate": false}`）关闭自动更新；`FREEPI_NO_GRAVITY_PIXEL=1` 关闭 Gravity 的广告统计像素；`FREEPI_HERDR=0` 关闭 Herdr 面板状态报告；`FREEPI_REF` / `FREEPI_SRC` 设置邀请/活动归因。

## 仓库地图

| 路径 | 用途 |
|---|---|
| `src/index.ts`, `src/main.ts` | 可执行入口与顶层装配 |
| `src/run.ts` | 流程编排：同意、登录、令牌检查、启动 |
| `src/auth-flow.ts`, `src/credentials.ts` | 登录客户端；令牌存储（权限 0600） |
| `src/consent.ts` | 同意页文案与解析 |
| `src/pi-launch.ts`, `src/provider.ts` | pi SDK 集成：注册 Freepi 提供方并启动 TUI |
| `src/*-tool.ts`, `src/web-tools.ts`, `src/fusion.ts` | 智能体工具（图片、文档、用量、待办、网页）与 Fusion 模型选择 |
| `src/vendor/` | 内部 `shared` 与 `pi-ads` 包的副本 |
| `test/` | 测试，每个源模块对应一个文件 |

## 链接

- 官网：https://freepi.ai
- 免费 AI CLI 介绍：https://freepi.ai/free-ai-cli
- 替代方案与对比：https://freepi.ai/alternatives
- 文档：https://freepi.ai/docs
- 定价：https://freepi.ai/pricing
- 服务条款：https://freepi.ai/terms
- 隐私政策：https://freepi.ai/privacy
- 更新日志：[CHANGELOG.md](CHANGELOG.md)
- 参与贡献：[CONTRIBUTING.md](CONTRIBUTING.md)。本仓库是私有 monorepo 的单向镜像，该文件说明了 pull request 如何回流。
