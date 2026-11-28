# 开场动画来源与许可

本目录 `splash/index.html` 直接取自开源项目 **Roxy-Antigravity-Boot-Animation**：

- 上游仓库：<https://github.com/xxjj2024/Roxy-Antigravity-Boot-Animation>
- 上游作者：xxjj2024（致敬 [wynneceles/ai-boot-animations](https://github.com/wynneceles/ai-boot-animations) 的 Celeste 方案）
- 使用文件：`antigravity-plugin/intro.html`（自包含单文件，内联 WebP 图层与咏唱音轨）
- 许可证：**GNU GPL v3**，全文见 `splash/LICENSE`

## 改动说明

- 原文件未修改，仅重命名为 `splash/index.html`，由博客首页以全屏 iframe 方式播放。
- 博客侧只负责：播放策略（首次 / 每次）、跳过按钮、播放结束后淡化为页面背景、`prefers-reduced-motion` 降级。

GPLv3 要求分发时保留许可证与源码获取方式；源码即上述上游仓库，若需修改请同步保留本文件。
