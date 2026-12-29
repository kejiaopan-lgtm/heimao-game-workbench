# 黑猫的游戏研发台

一个人 + AI 小队的本地游戏研发工作台：**立项 → 研发 → 测试 → 运营**。
当前版本：**v4.3**，桌面端为 macOS App（WKWebView）。

> **开源项目，采用 [MIT License](LICENSE)。** 可以自由使用、修改和分发，请保留版权与许可声明。

![休闲益智现在有 5 个核心玩法](screenshots/11-休闲益智-5种方向.png)

## 它是什么

一个不懂游戏开发的人也能按按钮推进的游戏工作台。一个游戏就是一个项目；每个项目都走同一条流水线，AI 小队负责准备资料、可玩版本、文案和检查，人负责选方向、确认、试玩、拍板和提交。

当前版本包含：

- **5 个游戏大类**：休闲益智、解谜、动作、文字、记忆。
- **12 个可玩的核心玩法**：
  - 休闲益智：分类整理、图案对消、猜字谜、物理解谜、找不同
  - 解谜：点灯解谜、数字滑块、迷你数独
  - 动作：顺序点选
  - 文字：成语接龙、妙语生花
  - 记忆：记忆配对
- **4 个阶段**：立项（选方向、确认立项包）→ 研发（可玩版、文案包、新手引导）→ 测试（AI 检查 + 真人试玩）→ 运营（上架包、上线内容、真实上架记录）。
- **立项锁定**：类型、核心玩法和题材在立项确认后锁定；研发阶段只执行和微调（标题、关卡、难度、开局），要改核心决定必须回立项重新确认，并清空旧成果。
- **可玩版**：本地引擎直接生成单文件离线 HTML5 小游戏，可试玩/下载/复用；所有新玩法都接入了这条链路。
- **AI 草稿 + 提示词**：当前“AI 小队”是本地结构化生成，并同时把完整上下文保存为可复制的 AI 工单提示词，方便交给外部 AI 精修；**没有内置任何 AI 服务密钥，也不会自动调用模型 API**。
- **平台边界**：平台登录、上传和最终提交由用户完成，工作台只准备上架材料和真实上架记录。

![三个新玩法的实际画面](screenshots/12-三种新玩法.png)

## 快速开始

### 直接使用桌面 App

1. 下载 [release/黑猫的游戏研发台-4.3.zip](release/黑猫的游戏研发台-4.3.zip)。
2. 解压得到 `黑猫的游戏研发台.app`，拖进 Applications 或直接双击。
3. 首次打开如果被 macOS Gatekeeper 拦截，右键 App → 打开。App 是本地临时签名，不是公证签名。
4. 用户数据保存在本机：

   `~/Library/Application Support/游戏研发中枢/workspace.json`

本仓库不包含任何实际用户的工作区数据。

### 从源码构建

环境：macOS、Python 3、Xcode Command Line Tools（`clang`、Cocoa / WebKit）。

```bash
python3 assemble_v3.py .
mv index.new.html index.html
bash build.sh
```

生成 `黑猫的游戏研发台.app`。`build.sh` 需要同目录的 `Fox.icns` 和 `main.m`。

当前发布形态是桌面 App；`index.html` 依赖桌面壳注入的 `window.storage` 桥接，不是独立的浏览器应用。

## 仓库结构

| 路径 | 说明 |
| --- | --- |
| `base-standalone-patched.html` | 桌面壳里的基础界面和运行引擎（含 `runFox` 游戏引擎） |
| `studio.css` / `studio-v4.css` | v3 基础样式 / v4 项目流水线样式 |
| `studio-data.js` | 玩法模板、题材、配色、样例市场数据 |
| `studio-app.js` | 旧版工作台、换皮、导出、发布、数据工具 |
| `studio-v4.js` | v4 项目层：立项、研发、测试、运营、AI 工单、项目圣经 |
| `assemble_v3.py` | 把基础页面、样式、数据和应用脚本拼成 `index.html` |
| `build.sh` / `main.m` | 构建并打包 macOS WKWebView 桌面壳 |
| `release/` | 可下载的桌面 App 发行包 |
| `screenshots/` | 产品截图 |
| `tests/` | WebKit 测试运行器和回归测试 |
| `docs/` | 架构、路线图与版本记录 |

更完整的技术说明见 [ARCHITECTURE.md](ARCHITECTURE.md)、[CHANGELOG.md](CHANGELOG.md) 和 [docs/ROADMAP-v4.md](docs/ROADMAP-v4.md)。

## 测试

测试使用一个本地 WKWebView 运行器，不依赖真实 App 窗口：

```bash
clang -fobjc-arc -fmodules -framework Cocoa -framework WebKit \
  tests/v4-harness.m -o tests/v4-harness

./tests/v4-harness index.html tests/v4-newgames.test.js - /tmp/result.json
```

部分测试以带真实项目记录的工作区快照作为输入，这些快照是私有的本地数据，不在仓库中；新玩法相关的 `v4-newgames.test.js`、`v4-expanded.test.js`、`v4-physics-input.test.js` 可以直接用空数据 `-` 运行。详见 [tests/README.md](tests/README.md)。

## 隐私与边界

- 用户工作区数据只保存在本机，不随仓库上传。
- 当前不包含任何第三方 API 密钥；市场参考页按需联网读取公开页面。
- 生成的小游戏是离线单文件 HTML；不含统计上报或自动发布能力。
- 本仓库使用 MIT License 开源；实际用户的 `workspace.json` 数据不包含在仓库中，请勿把真实项目数据或 API 密钥提交到公开仓库。
- 内置的市场榜单、玩家许愿池和封面图等示例来自公开页面，仅作离线演示使用，权利归来源平台和作者；详见 [THIRD_PARTY.md](THIRD_PARTY.md)。

## 许可

本项目的代码采用 [MIT License](LICENSE) 开源。
© 2026 黑猫的游戏研发台。
