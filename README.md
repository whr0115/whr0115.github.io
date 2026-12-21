# whr0115.github.io

个人博客网页 · https://whr0115.github.io/

## 目录

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面结构，不含内联样式与脚本 |
| `assets/css/style.css` | 全站样式、明暗主题、响应式、动效 |
| `assets/js/main.js` | 渲染卡片、主题/简洁模式、筛选排序搜索、进度条 |
| `assets/js/releases.js` | **实时查询最新 Release，生成「下载最新版」按钮**（本站仓库卡片） |
| `assets/js/rec-releases.js` | **实时查询最新 Release，生成「下载最新版」按钮**（作者推荐卡片） |
| `assets/js/download-route.js` | 选择下载线路：实测加速线路首字节延迟、自动选最快、官方直连兜底 |
| `assets/js/hitokoto.js` | 标题一言：中文过滤、科技主题加权、两行字号自适应 |
| `data/site.js` | 仓库卡片文案、分组、语言/许可证分布、**作者推荐条目**等配置（JSON 赋值） |
| `data/releases.js` | 本站仓库下载链接快照，由工作流自动刷新（JSON 赋值） |
| `data/rec-snapshots.js` | 作者推荐项目的下载链接快照（JSON 赋值） |
| `assets/icons/` | 联系区与 favicon 使用的官方品牌图标（SVG） |
| `scripts/update_snapshots.py` | 快照刷新脚本 |
| `.github/workflows/refresh-snapshots.yml` | 每 6 小时 / 手动刷新快照 |

## 发新版后按钮怎么同步

不需要改任何文件：

1. 访客每次打开页面，`releases.js` 都会请求各仓库的 `/releases/latest`，取最新的 `.apk` 资产生成按钮，带版本号和体积。
2. 请求失败时依次回退到「本机上次结果」→ `data/releases.js` 快照。
3. 工作流每 6 小时刷新一次快照（也可在 Actions 手动触发），保证国内网络或 API 限流时链接依然接近最新。
4. 页面上的「↻ 检查更新」可强制重新查询。

只有**新增/移除一个会发 APK 的仓库**时，才需要在 `data/site.js` 里改 `repo` 字段（或重新跑 `build_data.py`）。

## 选择下载线路

点击「下载最新版」不再直接下载，而是弹出线路面板，实测以下 4 条公共加速线路的首字节延迟：

| 名称 | 域名 | 形态 |
| --- | --- | --- |
| GH Proxy | `gh-proxy.org` | `https://gh-proxy.org/` + 原始 GitHub 附件地址 |
| GH Proxy.com | `gh-proxy.com` | `https://gh-proxy.com/` + 原始地址 |
| GH Proxy EdgeOne | `edgeone.gh-proxy.org` | `https://edgeone.gh-proxy.org/` + 原始地址 |
| GH Fast | `ghfast.top` | `https://ghfast.top/` + 原始地址 |

这些都是「路径前缀式」镜像，拼接规则一致；gh-proxy.com 官方自 2025-11-13 起把业务域名迁到 gh-proxy.org，EdgeOne 是其子加速节点。测速从浏览器发起 `mode:'no-cors'` 请求，响应头一到就 `AbortController.abort()`，只读开头、不下载完整 APK，超时 6.5 秒判为失败。结果按延迟排序、自动选最快并标「最快」，失败线路隐藏并计数；可手动改选、「重新测速」或「开始下载 · N ms」。全部线路不可用时会禁用主按钮，但「改用 GitHub 官方直连」始终可用，并在新标签打开。

面板明示「加速线路由第三方社区提供，无法保证文件未被修改」——在意完整性请用官方直连。线路清单写在 `assets/js/download-route.js` 的 `ROUTES` 数组，增删一条只改这里。

「作者推荐」区块的内容同样在 `data/site.js` 的 `recommend` 数组里，每条含 `name` / `kind` / `badge` / `tone` / `url` / `desc` / `extra`，加一条即可自动多一张卡片。

## 作者推荐里的下载与链接

有 GitHub Release 通道的推荐项可带 `repo` 字段（GitHub 全名）。`rec-releases.js` 每次打开页面查 `/releases/latest`，按以下规则挑 APK 后生成「下载最新版」按钮：

1. 只要 `.apk` 资产，按架构分档：`arm64` / `aarch64` / `arm64-v8a` 优先，其次无架构标记的通用包，`x86` / `x86_64` / `armeabi-v7a` 最后；
2. 同档内排除 `testkey` / `debug` 包（若排除后仍有候选）；
3. 剩下的取体积最小的，避免选到 2 GB 的容器镜像包。

按钮点击后仍交给 `download-route.js` 的线路面板，与本站仓库卡片共用一套逻辑。查询失败依次回落到本机缓存与 `data/rec-snapshots.js` 快照。

当前 13 个 `repo` 里，11 个有 APK 资产（含「光 · 实验室」这条闭源应用，更新通道在 `Yukstarlight/guang-lab`）；`happycola233/tchMaterial-parser` 与 `chthollyphile/folia-major` 只发桌面端二进制/dmg/zip，没有 APK，改用 `releaseUrl` 显示「前往 Releases」。其余闭源官网的下载按钮多为脚本渲染、没有可核验的稳定直链或公开版本 API，因此未挂「实时最新版」按钮，只保留官网入口。

`links` 字段用于一张卡片放多个平级链接：莫老师的附件表同时列出 B 站个人空间（`space.bilibili.com/1995424953`）与附件表网页。有 `links` 的卡片不再整卡跳转，底部渲染成独立的小胶囊链接。

## 全部仓库的收录口径

卡片不按托管平台分组，也不显示平台标签，统一放在「全部仓库」下，按内容主题分组（安卓应用 / 系统与容器 / 工具与主题 / 站点与脚本）。

同名项目只出一张卡：主数据取信息较全的那份，另一份存档收进卡片的「同名存档」折叠块，列出其地址、简介、许可证、语言与更新时间；两份内容略有差异时不作取舍，由读者自行裁断。当前有 4 个同名存档、2 个仅一处存档的项目，去重后共 9 张卡。筛选只保留「全部」与「可下载」，排序、搜索、相关项目照常可用。

数据由 `build_data.py` 生成：重复项判定基于 `GH_CARDS` 与 `GE_CARDS` 的同名项，新增/移除同名存档时重跑脚本即可。

## 自定义域名

站点已配置自定义域名 `111240.xyz`，仓库根目录的 `CNAME` 文件由 GitHub Pages 自动生成，内容与 Pages 设置里的 Custom domain 一致。

在域名注册商处把 DNS 指向 GitHub Pages 即可：

| 类型 | 主机记录 | 记录值 |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `whr0115.github.io` |

如需 IPv6，另加四条 AAAA：`2606:50c0:8000::153`、`2606:50c0:8001::153`、`2606:50c0:8002::153`、`2606:50c0:8003::153`。DNS 生效后 GitHub 会自动签发 HTTPS 证书，届时可在 Pages 设置里重新勾选 Enforce HTTPS；原 `whr0115.github.io` 会自动跳转到自定义域名。

## 本地预览

数据用 `<script src>` 加载，直接双击 `index.html` 也能看到卡片；实时查最新版本建议起静态服务器：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

## 许可证

本仓库的页面结构、样式、脚本与数据配置以 **GPL-3.0** 分发，全文见 `LICENSE`。

`assets/fonts/` 下的站酷仓耳渔阳体字体文件**不适用** GPL-3.0：字体版权归站酷所有，按其官方公益授权单独使用（见下方「标题美术字体」），本仓库不主张对字体文件的著作权，也不将其作为商品转售。

## 标题美术字体

主标题使用 **站酷仓耳渔阳体 W05**（站酷冠名的首款家族公益字库，仓耳字库字体设计师张少龙，2020 年 9 月发布）。官方声明「永久免费授权所有人使用（可免费商用）」，版权归站酷所有、全体造字者保留署名权；禁止改变字体原有名称或把字体文件作为商品转售牟利。字形结合宋、黑二体结构，转折处作圆角处理，方圆结合、厚重而不失灵动。

`assets/fonts/canger-yuyang-w05.woff2` 保留 GB2312 全部 6763 个汉字（约 840 KB），`woff` 为兼容兜底，因此一言的随机句子不会掉回系统字体。字体内部 name 表保持 `TsangerYuYangT W05` 原样，CSS 里的 `TitleCangerYuYangW05` 只是网页内部别名。

## 标题一言

主标题由 `hitokoto.js` 调用一言语句接口（`https://v1.hitokoto.cn/`）动态填充：

- 分类取 `c=k&c=e&c=f&c=d&c=i`（哲学/原创/网络/文学/诗词），并按屏宽限制 `max_length`（手机 16 字、平板 20 字、桌面 26 字）
- 只接受中文句子，含拉丁字母或日文假名一律重取；含科技、理性、探索等词的句子优先采用，最多 3 次请求、间隔 ≥ 700 ms，符合 v1 全球线路 QPS 2 的限制
- 句子按标点或长度中点拆成两行，每行 `white-space:nowrap`，再用 canvas 实测字宽把字号收敛到容器宽度内，因此不会出现叠字或第三行
- 标题链接指向 `https://hitokoto.cn?uuid=[uuid]`，按一言官方请求为一言文本附加跳转
- 接口不可达或始终返回非中文时，依次回落到本机上次成功结果（`localStorage`）与内置中文短句；内置短句仅作离线兜底，不冒充一言语库

页面右上角的阅读设置按钮（Aa）与首屏四张统计卡已移除，导航中的「联系」保持不变。

## 品牌图标

联系区与 favicon 一律使用各品牌的官方图形，没有自行绘制的替代图标：

| 文件 | 品牌 | 来源 |
| --- | --- | --- |
| `github.svg` | GitHub | Simple Icons 收录的 GitHub 官方标记（与 GitHub 自身支持页使用的原标同形） |
| `gitee.svg` | Gitee | Simple Icons 收录的 Gitee 官方标记 |
| `qq.svg` | QQ | Simple Icons 收录的 QQ 企鹅官方标记 |
| `outlook.svg` | Microsoft Outlook | selfh.st 官方应用图标库收录的 Outlook 产品原图 |

图形版权与商标归各品牌方所有，仅作指向对应服务的识别用途。GitHub 标记为黑色单色，暗色主题下用 CSS 反色，浅色主题保持原色。

## 其他

- 卡片元数据（文件数、分支数、Star、最后推送）是快照；下载链接是实时的。
- `.nojekyll` 保留，避免 GitHub Pages 忽略下划线目录。
