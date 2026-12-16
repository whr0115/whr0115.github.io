# whr0115.github.io

个人博客网页 · https://whr0115.github.io/

## 目录

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面结构，不含内联样式与脚本 |
| `assets/css/style.css` | 全站样式、明暗主题、响应式、动效 |
| `assets/js/main.js` | 渲染卡片与统计、主题/阅读设置、筛选排序搜索、进度条 |
| `assets/js/releases.js` | **实时查询最新 Release，生成「下载最新版」按钮** |
| `data/site.js` | 仓库卡片文案、分组、语言/许可证分布、**作者推荐条目**等配置（JSON 赋值） |
| `data/releases.js` | 下载链接快照，由工作流自动刷新（JSON 赋值） |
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

「作者推荐」区块的内容同样在 `data/site.js` 的 `recommend` 数组里，每条含 `name` / `kind` / `badge` / `tone` / `url` / `desc` / `extra`，加一条即可自动多一张卡片。

## 全部仓库的收录口径

卡片不按托管平台分组，也不显示平台标签，统一放在「全部仓库」下，按内容主题分组（安卓应用 / 系统与容器 / 工具与主题 / 站点与脚本）。

同名项目只出一张卡：主数据取信息较全的那份，另一份存档收进卡片的「同名存档」折叠块，列出其地址、简介、许可证、语言与更新时间；两份内容略有差异时不作取舍，由读者自行裁断。当前有 4 个同名存档、2 个仅一处存档的项目，去重后共 10 张卡。筛选只保留「全部」与「可下载」，排序、搜索、相关项目照常可用。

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

`assets/fonts/` 下的站酷高端黑字体子集**不适用** GPL-3.0：字体版权归站酷所有，按其官方公益授权单独使用（见下方「标题美术字体」），本仓库不主张对字体文件的著作权，也不将其作为商品转售。

## 标题美术字体

主标题使用 **站酷高端黑**（ZCOOL 公益字体，2014 年「汉字百人舞」集体造字），官方声明「免费授权全社会使用（包括商用）」，版权归站酷所有、造字者保留署名权；禁止改变字体原有名称或把字体文件作为商品转售牟利。学习交流与网页嵌入均在授权范围内。

`assets/fonts/title-zcool-gdh.woff2` 是仅包含标题 15 个汉字的子集（约 3.5 KB），`woff` 为兼容兜底；不依赖访客手机自带字体。字体内部 name 表保持原样，CSS 里的 `TitleZcoolGDH` 只是网页内部别名。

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
