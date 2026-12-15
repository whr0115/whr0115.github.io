window.SITE = {
  "meta": {
    "total": 14,
    "github": 8,
    "gitee": 6,
    "langCount": 19,
    "apkCount": 6
  },
  "stats": [
    {
      "to": 16,
      "label": "仓库总数（含 Gitee）"
    },
    {
      "text": "8 + 6",
      "label": "公开仓库 · GH / Gitee"
    },
    {
      "to": 19,
      "label": "涉及编程语言"
    },
    {
      "to": 5,
      "label": "可下载的程序"
    }
  ],
  "groups": [
    {
      "name": "安卓应用",
      "suffix": "GitHub"
    },
    {
      "name": "系统与容器",
      "suffix": "GitHub"
    },
    {
      "name": "工具与主题",
      "suffix": "GitHub"
    },
    {
      "name": "国内镜像与独有项目",
      "suffix": "Gitee"
    }
  ],
  "cards": [
    {
      "name": "folia",
      "platform": "github",
      "group": "安卓应用",
      "badge": "个人维护",
      "tone": "pink",
      "description": "Folia 是面向 Android 平台的开源音乐播放器，采用 React + TypeScript + Vite 构建界面，通过 Capacitor 与 Kotlin 原生层对接系统能力。项目聚焦歌词呈现，提供逐字同步歌词、动态歌词壁纸与状态栏歌词；支持扫码登录后由应用直接调用音乐平台官方接口，无需自建服务端或第三方中转，使用 aarch64。本仓库为上游停止维护后的非官方个人维护分支，依据 AGPL-3.0 许可证分发。",
      "highlight": "逐字同步歌词、动态歌词壁纸、状态栏歌词；扫码登录后由 App 直连官方接口，不经过中转。30 个分支、完整 CI 与 Issue 模板，是当前最活跃的主项目。",
      "topics": [
        "agpl3",
        "android",
        "capacitor",
        "folia",
        "kotlin",
        "live-wallpaper",
        "lyrics",
        "music-player"
      ],
      "lang": "TypeScript",
      "license": "AGPL-3.0",
      "files": 7045,
      "branches": 30,
      "stars": 2,
      "pushed": "2026-12-14T14:17:44Z",
      "url": "https://github.com/whr0115/folia",
      "readme": "# Folia 一个安卓音乐播放器，主要想把歌词做好看：逐字跟唱的歌词、会动的歌词壁纸，还有贴在状态栏那一行的歌词。 上游不维护了，这个分支我自己接着改。装上就能用，不用搭服务器，也不用登我的账号。网易云、QQ 音乐、酷狗扫码登录之后，搜歌、歌单、歌词、封面都是 App 自己去找官方要的，不经过别人的中转。没填 AI 的 Key 就只有「AI 生成主题」用不了，听歌不受影响。 新包发在 [Releases](https://github",
      "defaultBranch": "main",
      "size": 381101,
      "repo": "whr0115/folia",
      "hasApk": true,
      "related": [
        "March7thAssistant-Android",
        "moongazer-mobile"
      ],
      "sortPushed": 1797257864,
      "sortLicense": "AGPL-3.0"
    },
    {
      "name": "March7thAssistant-Android",
      "platform": "github",
      "group": "安卓应用",
      "badge": "非官方二改",
      "tone": "orange",
      "description": "三月七小助手非官方安卓二改 · 仅安卓端（基于上游 v2026.12.6）：云·星穹铁道代肝、旧手机省电档（1fps 预览）、付费排队弹窗+通知栏、Gitee 双源更新、兑换码填一次记住+前瞻新码提示、冷启动免责弹窗。PC 源码已移除，APK 由 GitHub Actions 构建；与原作者无关，风险自担。使用 aarch64。",
      "highlight": "仅保留安卓端的星穹铁道自动化二改：云代肝、1fps 省电预览、排队弹窗与常驻通知、兑换码记忆、Gitee 双源更新，APK 由 GitHub Actions 构建。",
      "topics": [
        "android",
        "chaquopy",
        "cloud-gaming",
        "honkai-star-rail",
        "jetpack-compose",
        "kotlin",
        "shizuku",
        "unofficial-fork"
      ],
      "lang": "Python",
      "license": "GPL-3.0",
      "files": 1899,
      "branches": 2,
      "stars": 0,
      "pushed": "2026-12-15T13:05:15Z",
      "url": "https://github.com/whr0115/March7thAssistant-Android",
      "readme": "<div align=\"center\"> <h1 align=\"center\"> <img src=\"./assets/screenshot/March7th.png\" width=\"200\"> <br/> March7thAssistant · 安卓二改 </h1> <p align=\"center\"><strong>本次二改只改安卓端</strong></p> </div> > [!IMPORTANT] > 本仓库是 [moesno",
      "defaultBranch": "main",
      "size": 138006,
      "repo": "whr0115/March7thAssistant-Android",
      "hasApk": true,
      "related": [
        "folia",
        "moongazer-mobile"
      ],
      "sortPushed": 1797339915,
      "sortLicense": "GPL-3.0"
    },
    {
      "name": "moongazer-mobile",
      "platform": "github",
      "group": "安卓应用",
      "badge": "独立编写",
      "tone": "cyan",
      "description": "望月 · 手机祈愿簿 — 从零独立编写的安卓抽卡记录查看器：原神 / 星穹铁道 / 绝区零，UIGF 本地解析 + 原生 WebView APK。使用 aarch64。",
      "highlight": "从零写的抽卡记录查看器，覆盖原神 / 星穹铁道 / 绝区零；UIGF / SRGF 本地解析，数据只留在本机，网页 + 原生 WebView APK + CI 全自行实现。",
      "topics": [],
      "lang": "HTML",
      "license": "未声明",
      "files": 71,
      "branches": 1,
      "stars": 0,
      "pushed": "2026-12-14T14:17:35Z",
      "url": "https://github.com/whr0115/moongazer-mobile",
      "readme": "# 星历（使用 aarch64） 一个**从零独立编写**的安卓抽卡记录查看器：原神 / 星穹铁道 / 绝区零三款游戏，UIGF / SRGF 在本地解析，算总抽数、五星/四星率、各卡池垫数与平均出货、最近五星、月度分布。网页、原生 APK 壳、CI 构建脚本全部自行实现，**不包含任何第三方同类项目的代码**。 数据只存在本机：不上传、不经过第三方服务器；需要取数时由用户自己登录官方账号，取到的记录也只留在本机。 顶栏不显示应用名，而",
      "defaultBranch": "main",
      "size": 7130,
      "repo": "whr0115/moongazer-mobile",
      "hasApk": true,
      "related": [
        "folia",
        "March7thAssistant-Android"
      ],
      "sortPushed": 1797257855,
      "sortLicense": "未声明"
    },
    {
      "name": "PocketVM",
      "platform": "github",
      "group": "系统与容器",
      "badge": "自研骨架",
      "tone": "green",
      "description": "自研 Android Linux 容器 App：PTY + PRoot + Ubuntu aarch64 rootfs 首启直链下载（后续接 Windows Profile）。使用 aarch64。",
      "highlight": "不 fork Termux / Winlator 的 Android Linux 容器：Kotlin + C/JNI 的 PTY 桥、PRoot、Ubuntu aarch64 rootfs 首启直链下载、断点续传与 SHA-256 校验。",
      "topics": [],
      "lang": "Kotlin",
      "license": "GPL-3.0",
      "files": 123,
      "branches": 2,
      "stars": 0,
      "pushed": "2026-12-14T14:17:40Z",
      "url": "https://github.com/whr0115/PocketVM",
      "readme": "# PocketVM 第一版骨架 目标：**自己写的 Android App**，先跑通 Linux 程序（写代码用），后续再接 Windows Profile。 不 fork ZeroTermux / Winlator / Termux，只借鉴它们的架构思路。 ## ⚡ 这个 zip 能不能「直接丢给打包软件」？ **不能一步到位，分三层看：** | 你想做的事 | 能不能 | 怎么做 | |---|---|---| | 把 **zi",
      "defaultBranch": "main",
      "size": 1496,
      "repo": "whr0115/PocketVM",
      "hasApk": true,
      "related": [
        "pocketvm-vnc-viewer",
        "axeron-manager"
      ],
      "sortPushed": 1797257860,
      "sortLicense": "GPL-3.0"
    },
    {
      "name": "pocketvm-vnc-viewer",
      "platform": "github",
      "group": "系统与容器",
      "badge": "配套组件",
      "tone": "green",
      "description": "Android 端本机回环的 VNC Viewer，接 PRoot 容器里 Xvfb 起的桌面。架构参考 Termux / ZeroTermux 的 PTY + PRoot + Profile 分层，传输层用 noVNC 那套 websockify 桥接。使用 aarch64。",
      "highlight": "PocketVM 的本机回环 VNC Viewer：容器里 Xvfb 起桌面，用 noVNC 的 websockify 桥接，全程只走 127.0.0.1，不碰局域网与公网。",
      "topics": [],
      "lang": "JavaScript",
      "license": "未声明",
      "files": 6,
      "branches": 1,
      "stars": 0,
      "pushed": "2026-12-14T14:17:02Z",
      "url": "https://github.com/whr0115/pocketvm-vnc-viewer",
      "readme": "# PocketVM 本机回环 VNC Viewer 真桌面路线：Linux 侧起 X 桌面 + VNC 服务端，安卓本机用浏览器当 Viewer， 全程只走 `127.0.0.1`，不碰局域网/公网。 ## 为什么这样搭 PRoot **不隔离网络命名空间**，容器里 VNC 监听的 `127.0.0.1` 就是本机的 `127.0.0.1`；`桌面 / VNC`、`start-desktop.sh`、`DESKTOP=minimal",
      "defaultBranch": "main",
      "size": 193,
      "repo": null,
      "hasApk": false,
      "related": [
        "PocketVM",
        "axeron-manager"
      ],
      "sortPushed": 1797257822,
      "sortLicense": "未声明"
    },
    {
      "name": "axeron-manager",
      "platform": "github",
      "group": "系统与容器",
      "badge": "上游分支",
      "tone": "purple",
      "description": "Axeron：基于 fahrez182/AxManager 的 Apache-2.0 分支（包名 frb.axeron.manager）。ADB 特权环境、插件引擎与 WebUI、权限管理、蓝紫 Compose 主题；WebUI 链接一律应用内预览。保留 LICENSE / NOTICE 与上游署名。使用 aarch64。",
      "highlight": "基于 fahrez182/AxManager 的 Apache-2.0 分支：ADB 特权环境、Magisk 风格插件引擎与 WebUI、按签名证书绑定的权限管理、蓝紫 Compose 主题，带官网源码与自动打包 CI。",
      "topics": [],
      "lang": "Kotlin",
      "license": "Apache-2.0",
      "files": 368,
      "branches": 3,
      "stars": 0,
      "pushed": "2026-12-14T14:19:11Z",
      "url": "https://github.com/whr0115/axeron-manager",
      "readme": "# Axeron Manager (AxManager) A privileged environment for Android that runs on **ADB (shell) permissions**, or on **root** when you have it. AxManager keeps a background server alive and builds on it: Magisk-style plugin",
      "defaultBranch": "master",
      "size": 36433,
      "repo": "whr0115/axeron-manager",
      "hasApk": true,
      "related": [
        "PocketVM",
        "pocketvm-vnc-viewer"
      ],
      "sortPushed": 1797257951,
      "sortLicense": "Apache-2.0"
    },
    {
      "name": "agent-purge",
      "platform": "github",
      "group": "工具与主题",
      "badge": "上游镜像",
      "tone": "blue",
      "description": "agent-purge 是面向本地开发环境的 coding agent 人设与提示词编排工具，可统一管理 Pi、Codex、Claude Code、OpenCode、Qwen Code 等执行器的 system prompt 及项目规则文件（AGENTS.md / CLAUDE.md / QWEN.md）。支持 Web 与 CLI 热切换、写入前 diff 预览与 SHA 冲突检测，并保留原字节快照以实现逐位回滚；零生产依赖、本地优先，数据默认存放于 ~/.agent-purge/。本仓库为 ZiChuanLan/agent-purge 的镜像存档，采用 MIT 许可证。",
      "highlight": "统一接管 Pi / Codex / Claude Code / OpenCode / Qwen Code 等 coding agent 的人设与 system prompt；Web / CLI 热切换、写入前 diff 预览、原字节快照可逐位回滚。",
      "topics": [],
      "lang": "JavaScript",
      "license": "MIT",
      "files": 234,
      "branches": 1,
      "stars": 0,
      "pushed": "2026-12-14T14:16:45Z",
      "url": "https://github.com/whr0115/agent-purge",
      "readme": "<div align=\"center\"> <p> <img src=\"web/assets/logo.svg\" width=\"72\" height=\"72\" alt=\"agent-purge logo\" /> </p> # agent-purge **一份人设，统一接管本机多个 coding agent。** [English](README.en.md) | [日本語](README.ja.md) | 简体中文 [![npm](htt",
      "defaultBranch": "main",
      "size": 3487,
      "repo": null,
      "hasApk": false,
      "related": [
        "dsh-cyrene-aurora",
        "pocketvm-vnc-viewer"
      ],
      "sortPushed": 1797257805,
      "sortLicense": "MIT"
    },
    {
      "name": "dsh-cyrene-aurora",
      "platform": "github",
      "group": "工具与主题",
      "badge": "同人主题",
      "tone": "pink",
      "description": "昔涟 · 拾光 —— 星海极光主题 / 整合自社区主题层，保留上游 MIT 署名",
      "highlight": "给 DeepSeek Harness 换一套「昔涟 · 拾光」的粉白毛玻璃观感：开屏动画、人格设定、表情包、长期记忆与世界书，整合社区主题层并保留上游 MIT 署名。",
      "topics": [],
      "lang": "JavaScript",
      "license": "MIT",
      "files": 37,
      "branches": 1,
      "stars": 0,
      "pushed": "2026-12-08T13:29:53Z",
      "url": "https://github.com/whr0115/dsh-cyrene-aurora",
      "readme": "# 昔涟 · 拾光（dsh-cyrene-aurora） 粉白毛玻璃主题 + 开机开屏动画，给 DeepSeek Harness 换一套昔涟的浅色观感。 非官方同人作品，与 miHoYo / HoYoverse、DeepSeek 均无隶属或背书关系。 --- ## 安装 ### 方式一：从仓库直接装（推荐） DSH 侧边栏「插件」页 → 右上角「安装插件」→ 输入框填： ```text https://github.com/whr011",
      "defaultBranch": "main",
      "size": 3182,
      "repo": null,
      "hasApk": false,
      "related": [
        "agent-purge",
        "pocketvm-vnc-viewer"
      ],
      "sortPushed": 1796736593,
      "sortLicense": "MIT"
    },
    {
      "name": "folia",
      "platform": "gitee",
      "group": "国内镜像与独有项目",
      "badge": "公开",
      "tone": "blue",
      "description": "国内镜像侧，界面 React + Capacitor、系统交互 Kotlin 原生；支持网易云、QQ 音乐、酷狗、Spotify、YouTube Music、Apple Music、Navidrome 与本地文件。",
      "highlight": "",
      "topics": [],
      "lang": "TypeScript / Kotlin",
      "license": "AGPL-3.0",
      "files": 0,
      "branches": 1,
      "stars": 0,
      "pushed": "2026-12-15T00:00:00Z",
      "url": "https://gitee.com/wwhhrr0115/folia",
      "readme": "",
      "defaultBranch": "main",
      "size": 0,
      "repo": null,
      "hasApk": false,
      "giteeRelease": null,
      "giteeTag": null,
      "related": [],
      "sortPushed": 1797292800,
      "sortLicense": "AGPL-3.0"
    },
    {
      "name": "March7thAssistant-Android",
      "platform": "gitee",
      "group": "国内镜像与独有项目",
      "badge": "公开",
      "tone": "blue",
      "description": "双源更新用的国内源，最新标签已到 v2026.12.14；Python 92% + Kotlin / Java，非官方安卓二改。",
      "highlight": "",
      "topics": [],
      "lang": "Python",
      "license": "GPL-3.0",
      "files": 0,
      "branches": 1,
      "stars": 0,
      "pushed": "2026-12-14T00:00:00Z",
      "url": "https://gitee.com/wwhhrr0115/March7thAssistant-Android",
      "readme": "",
      "defaultBranch": "main",
      "size": 0,
      "repo": null,
      "hasApk": true,
      "giteeRelease": "https://gitee.com/wwhhrr0115/March7thAssistant-Android/releases",
      "giteeTag": "v2026.12.14",
      "related": [],
      "sortPushed": 1797206400,
      "sortLicense": "GPL-3.0"
    },
    {
      "name": "dsh-cyrene-aurora",
      "platform": "gitee",
      "group": "国内镜像与独有项目",
      "badge": "公开",
      "tone": "blue",
      "description": "星海极光主题：中英双语 locale、插件图标、开屏立绘、表情包与贴纸；原始设计来自两个 MIT 上游，保留 THIRD-PARTY-NOTICES。",
      "highlight": "",
      "topics": [],
      "lang": "JavaScript",
      "license": "MIT",
      "files": 0,
      "branches": 1,
      "stars": 0,
      "pushed": "2026-12-13T00:00:00Z",
      "url": "https://gitee.com/wwhhrr0115/dsh-cyrene-aurora",
      "readme": "",
      "defaultBranch": "main",
      "size": 0,
      "repo": null,
      "hasApk": false,
      "giteeRelease": null,
      "giteeTag": null,
      "related": [],
      "sortPushed": 1797120000,
      "sortLicense": "MIT"
    },
    {
      "name": "naiwa-site-rework",
      "platform": "gitee",
      "group": "国内镜像与独有项目",
      "badge": "公开",
      "tone": "blue",
      "description": "奶娃整站二改存档：主页 + 六个入口（勇者奶娃传 / 贪吃蛇 / 陈富国行动 / 反向跳一跳 / 课本 / 小主页），Node.js 单进程 + Phaser 3 + socket.io，含登录后台与三榜。注意此版为真实姓名绑定 + 名单占位配置。",
      "highlight": "",
      "topics": [],
      "lang": "JavaScript",
      "license": "未声明",
      "files": 0,
      "branches": 1,
      "stars": 0,
      "pushed": "2026-12-12T00:00:00Z",
      "url": "https://gitee.com/wwhhrr0115/naiwa-site-rework",
      "readme": "",
      "defaultBranch": "main",
      "size": 0,
      "repo": null,
      "hasApk": false,
      "giteeRelease": null,
      "giteeTag": null,
      "related": [],
      "sortPushed": 1797033600,
      "sortLicense": "未声明"
    },
    {
      "name": "agent-purge",
      "platform": "gitee",
      "group": "国内镜像与独有项目",
      "badge": "公开",
      "tone": "blue",
      "description": "本地提示词与人设编排控制台，支持 Web / CLI 热切换与可逆写入；上游 ZiChuanLan/agent-purge 镜像，零生产依赖、数据本地优先。",
      "highlight": "",
      "topics": [],
      "lang": "JavaScript",
      "license": "MIT",
      "files": 0,
      "branches": 1,
      "stars": 0,
      "pushed": "2026-12-11T00:00:00Z",
      "url": "https://gitee.com/wwhhrr0115/agent-purge",
      "readme": "",
      "defaultBranch": "main",
      "size": 0,
      "repo": null,
      "hasApk": false,
      "giteeRelease": null,
      "giteeTag": null,
      "related": [],
      "sortPushed": 1796947200,
      "sortLicense": "MIT"
    },
    {
      "name": "idle-site",
      "platform": "gitee",
      "group": "国内镜像与独有项目",
      "badge": "公开",
      "tone": "blue",
      "description": "Gitee 独有的轻量网页游戏平台：Python 3.12 内置 HTTP + 原生 JS + SQLite + Docker，多人房间、SSE 实时消息、在线状态与访问统计。",
      "highlight": "",
      "topics": [],
      "lang": "JavaScript / Python",
      "license": "未声明",
      "files": 0,
      "branches": 1,
      "stars": 0,
      "pushed": "2026-12-10T00:00:00Z",
      "url": "https://gitee.com/wwhhrr0115/idle-site",
      "readme": "",
      "defaultBranch": "main",
      "size": 0,
      "repo": null,
      "hasApk": false,
      "giteeRelease": null,
      "giteeTag": null,
      "related": [],
      "sortPushed": 1796860800,
      "sortLicense": "未声明"
    }
  ],
  "langDist": [
    [
      "JavaScript",
      9
    ],
    [
      "HTML",
      8
    ],
    [
      "CSS",
      6
    ],
    [
      "Python",
      6
    ],
    [
      "C",
      5
    ],
    [
      "Shell",
      5
    ],
    [
      "Kotlin",
      4
    ],
    [
      "C++",
      4
    ],
    [
      "Java",
      4
    ]
  ],
  "licenses": [
    [
      "未声明",
      3
    ],
    [
      "GPL-3.0",
      2
    ],
    [
      "MIT",
      2
    ],
    [
      "AGPL-3.0",
      1
    ],
    [
      "Apache-2.0",
      1
    ],
    [
      "NOASSERTION",
      1
    ]
  ],
  "langColor": {
    "TypeScript": "#3178c6",
    "Kotlin": "#a97bff",
    "Python": "#3572a5",
    "JavaScript": "#f1e05a",
    "Java": "#b07219",
    "HTML": "#e34c26"
  },
  "langNote": "主语言最高频：JavaScript。单仓库体量最大的是 folia（7045 个文件、30 个分支），最小的是 pocketvm-vnc-viewer（6 个文件）。"
};
