# 寻声 · Buttonwood 的数字工作室

一个使用 Node.js + 原生前端的个人站点，包含博客、工具集、足迹地图、音视频通话与互动工作室。

- 音视频通话
- JupyterLab 跳转
- 网站推荐（设计灵感）
- `blog/*.md` 自动渲染 + 代码高亮
- 足迹地图
- 互动「数字工作室」场景

上线网址：<https://buttonwood.cn>

![intro.gif](https://buttonwood.cn/img/video/intro.gif)

## 目录结构

```
.
├── index.html              # 首页：星空沉浸页（默认入口，含 Roxy 开场动画）
├── home-mobile.html        # 旧移动端入口（自动跳转到首页）
├── room.html               # 数字工作室（可点击探索的插画房间，桌面子项目）
├── world.html              # 数字工作室（移动端场景）
├── training.html           # 健身计划页
├── tools.html              # 工具集合入口
├── projects.html           # 个人项目
├── designIdea.html         # 设计灵感
├── photoIdea.html          # 足迹地图
├── createIdea.html         # 个人博客（渲染 blog/*.md）
├── buttonwood.html         # 关于 / 联系
├── sitemap.html            # 站点地图页
├── 404.html                # 自定义 404
│
├── partials/               # 侧边栏 HTML 片段（页面 fetch 注入，勿直接访问）
│   ├── leftbox.html
│   └── neo-leftbox.html
│
├── css/
│   ├── style.css           # 通用样式 + 字体声明
│   ├── font.css            # 侧边栏图标类
│   ├── neo.css             # 新版侧边栏样式
│   ├── room.css            # 数字工作室场景样式
│   ├── training.css        # 健身页样式
│   ├── codestyle.css       # 代码块样式
│   ├── opening.css         # 开场动画外壳样式（iframe 承载 / 跳过 / 背景化）
│   └── vendor/             # 第三方样式（github-markdown 主题）
│
├── js/
│   ├── room.js             # 工作室交互面板
│   ├── training.js         # 健身页逻辑
│   ├── neo.js / reg.js / router.js
│   ├── blog.js             # 博客列表与 markdown 渲染
│   ├── china-map.js / mapData.js
│   ├── chat.js / videoRoom.js
│   ├── opening.js          # 首页开场动画外壳（播放策略 / 跳过 / 淡出为背景）
│   ├── mapData/            # 足迹地图用户数据（bw.json / st.json）
│   └── vendor/             # 第三方库（echarts、socket.io、marked、highlight、china 地图、bideo）
│
├── img/
│   ├── brand/              # logo.png、默认头像 bw.jpg
│   ├── bg/                 # 背景图（首页底纹 / 登录页 / 视频封面）
│   ├── tech/               # 技术栈图标（rust、python、java、android、jupyter）
│   ├── photos/             # 个人照片
│   ├── illustration/       # 场景插画（china-studio-map.svg）
│   ├── icon/               # 侧边栏图标、表单输入图标、webicon/ 网站图标
│   ├── userAvatar/         # 用户头像（按用户名动态加载）
│   ├── video/              # 视频与动图
│   ├── opening/            # 开场动画参考素材（分镜图 / 关键帧，未直接使用，动画本体在 splash/）
│   └── _archive/           # 已停用的历史素材（icon/、icon-webicon/ 等，未被引用）
│
├── fonts/                  # 字体原文件（font-spider 产物在 .font-spider/）
├── splash/                 # 开场动画本体（开源项目 Roxy-Antigravity-Boot-Animation，GPLv3，见 NOTICE.md）
│                           # 播放结束后首页保留 42% 的 Roxy 静态背景（img/opening/roxy-ambient.webp）
├── blog/                   # 博文 markdown + 图片 + blogs.json
├── docs/                   # 项目文档（TODO、作业记录）
├── server/                 # Node 服务：登录、聊天、音视频房间、日志
├── tools/                  # 独立小工具页面（2048、哈希、Base64…）
│
├── CNAME / ads.txt / robots.txt / sitemap.xml   # 部署与 SEO 配置（需留在根目录）
└── .github/workflows/      # GitHub Pages 发布流程
```

### 约定

- **第三方库**统一放 `js/vendor/`、`css/vendor/`；业务脚本放在各自目录。
- **图片按用途分目录**：`brand/`（标识）、`bg/`（背景）、`tech/`（技术栈图标）、`photos/`（照片）、`illustration/`（插画）、`icon/`（图标）。新增图片请归入对应目录，不要直接放在 `img/` 根下。
- **侧边栏片段**放 `partials/`，页面通过 `fetch('partials/xxx.html')` 注入，片段内的相对路径以「使用它的页面」为基准。
- **页面 HTML 保留在根目录**：线上地址已被收录，移动目录会改变 URL。
- **不再使用的素材**移入 `img/_archive/`，不直接删除。
- 含中文路径的 CSS 需在首行声明 `@charset "UTF-8";`，否则浏览器编码解析不一致会导致图标 404。

## 本地预览

```bash
python3 -m http.server 8765
# 访问 http://localhost:8765/
```

## 开始搭建

1. 下载 Node.js 及相关依赖，使用 `node server/server.js` 启动服务器。
2. 若要使用音视频通话功能，还需下载 coturn 并在 3874 端口启动 STUN/TURN 服务。
3. 若要使用 JupyterLab，还需要在 `localhost:8888` 启动 JupyterLab。

## 发布博文

将 markdown 文件放在 `blog/` 目录下即可，`createIdea.html` 会自动读取 `blog/blogs.json` 与 `blog/*.md` 渲染并高亮代码。
