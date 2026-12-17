<p align="center"><img src="https://freepi.ai/brand/free-pi-cli-lockup.png" alt="Freepi CLI" width="360"></p>

# free-pi-cli

**终端里的免费 AI 编程智能体。**

Freepi 运行 [pi](https://github.com/earendil-works/pi) 编程智能体，并免费提供模型访问。终端里展示的广告和每日免费额度为其付费，你永远不需要自己处理模型 API Key。

> 本文档由 [free-pi-cli 官方 README](https://github.com/dennisonbertram/free-pi-cli/blob/main/README.md) 翻译而来，内容可能随上游更新而变化，请以原文为准。

## 安装与运行

```
npx -y free-pi-cli@latest
```

或者安装一次，之后按名称运行：

```
npm install -g free-pi-cli
free-pi-cli
```

需要 Node 22.15 或更新版本（Current 线需要 23.8+；`/reverse-engineer-anything` 需要 Node 22.19+、24.11+ 或 26+）。命令是 `free-pi-cli`，不是 `pi`。

### Windows

Freepi 支持 Windows 11，Intel/AMD 与 Arm 架构均可。

- 在全新安装的 Windows 上，PowerShell 里运行 `npx free-pi-cli@latest` 可能因“在此系统上禁止运行脚本”而失败。这是 PowerShell 的默认策略拦截了 npm 的 `npx.ps1`。可以改用 `npx.cmd free-pi-cli@latest`、打开命令提示符，或执行一次 `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` 允许本地脚本。
- [Git for Windows](https://git-scm.com/download/win) 是可选的推荐项。安装后智能体会在 Git Bash 中执行 shell 命令；未安装时则在 PowerShell 中执行。

## 使用方法

```
cd your-project
npx -y free-pi-cli@latest
```

首次运行时，你需要同意条款并在 freepi.ai 上登录（推荐 GitHub，也支持 Google 或邮箱）。然后直接用自然语言描述你的需求，智能体会在当前目录里读取、修改和运行代码。

对于某些代码改动，Freepi 可能会在修改源文件前先运行一个失败的测试。如果项目没有测试，它可能会新建一个小的测试文件。你可以让它跳过测试。

用同样的方式再次运行即可保持登录状态。常用参数：`--continue`（或 `--resume`）恢复上一次会话，`--new` 重新开始，`--session <id>` 恢复指定会话，`--import [claude|codex|opencode]` 导入会话，`--device-login` 使用 GitHub 设备码流程代替浏览器登录，`--redeem <code>` 兑换积分码，`--ref <code>` / `--src <channel>` 记录来源归因。设置与登录信息保存在 `~/.free-pi/agent`，与已有的 `~/.pi/agent` 互不影响。

会话内常用的斜杠命令包括 `/usage`、`/model`、`/buy-credits`、`/redeem`、`/dashboard`、`/import`、`/todos`、`/tools`、`/copy-code`、`/rename`、`/remote`（Telegram）、`/invite`、`/referrals`、`/feedback`、`/bug`、`/reverse-engineer-anything`、`/update`、`/whats-new` 和 `/help`。

在 [Herdr](https://herdr.dev) 中，Freepi 会在侧边栏报告空闲/工作中/受阻状态，并能在 Herdr 重启后恢复同一会话（`npx --yes free-pi-cli@latest --session <id>`）。该功能在 Herdr 之外默认关闭，也可以用 `FREEPI_HERDR=0` 或在 `~/.free-pi/config.json` 中设置 `"herdr": false` 关闭。

退出登录请运行 `npx free-pi-cli logout`。当它能够连接到签发你登录态的服务器时，会在所有设备上结束该登录态；随后删除本机存储的令牌，并打印具体做了什么，包括无法在服务端确认退出时的情况。

## 为什么选择 Freepi？

- **免费起步。** 用 GitHub 登录即可获得每日免费额度，`/usage` 查看剩余用量；想要更多可以用 `/buy-credits` 购买积分。
- **多种模型。** 用 `/model` 选择模型，包括 DeepSeek、GPT、Claude、GLM、Kimi、Qwen 等，完整列表见常见问题。
- **免费的网页搜索、文档查询、图片、视觉与网站。** 智能体可以搜索网页、查询最新的库文档、生成并查看图片、用 Freepi Sites 发布静态应用、生成本地 HTML 产物，符合条件的账号还可以生成视频，或运行子智能体与 Fusion 规划。
- **带着会话迁移。** `/import` 可以在 Freepi 中继续 Claude Code 或 Codex 的会话，也可以用 `free-pi-cli --import` 直接开始。发送任何内容前都会先询问，并在本机先移除密钥。
- **可扩展。** 用 `free-pi-cli mcp add` 添加自己的 MCP 服务器；使用内置技能（例如 `freepi-security-audit`、`freepi-sites`、`long-jobs`、`browser`、`documents-pdf`、`presentations` 以及 `ux-*` 系列，完整列表见 `packages/cli/skills`）；还可以让智能体用待办清单跟踪多步骤任务（`/todos`）。
- **邀请好友。** `/invite` 获取邀请链接，推荐成功可获得奖励积分（`/referrals`）。

## 常见问题

### 为什么它是免费的？

终端里展示的广告和每日免费额度覆盖了模型的成本。额度用完后，你可以等到次日，或者购买积分。

### 有哪些模型可用？

模型列表会变化。运行 `/model` 查看你当前可用的模型。默认模型是 Particle-1；目录中的其他示例包括 DeepSeek V4 Pro、DeepSeek V4.1 Flash、Claude Haiku 5.5、GPT-6 Luna、GPT-6.1 Terra、GPT-OSS 120B、GLM 5.3 Flash、Kimi K3.1 Pro、MiMo V2.6 Flash、Qwen3.5 35B、Solar Pro 4 和 Muse Spark Open。越大的模型消耗每日额度越快。

### 在哪些地区可用？

大多数国家。受美国制裁法规限制，Freepi 不在伊朗、古巴、朝鲜和叙利亚提供服务。部分地区的免费额度也可能受到限制。

### 我的数据会被用于训练 AI 吗？

Freepi 可能会使用你的会话改进和训练模型。详情见隐私政策 https://freepi.ai/privacy ，请不要在 Freepi 中处理不允许分享的代码或数据。

### 它会读取项目以外的文件吗？

智能体可以读取你的用户账户能访问的任何文件，但只会读取完成当前请求所需的内容。项目设置和扩展只有在你信任该文件夹后才会加载。

## 开发

```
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
| `skills/` | 内置的智能体技能 |

## 链接

- 官网：https://freepi.ai
- 文档：https://freepi.ai/docs
- 服务条款：https://freepi.ai/terms
- 隐私政策：https://freepi.ai/privacy
- 更新日志：[CHANGELOG.md](CHANGELOG.md)
- 参与贡献：[CONTRIBUTING.md](CONTRIBUTING.md)。本仓库是私有 monorepo 的单向镜像，该文件说明了 pull request 如何回流。
