# Kinetic Flip Display · 36×16 翻转点阵屏

一块长在浏览器里的「翻转点阵屏」：36 × 16 颗三棱柱，每颗可以停在三个面上 —— 墨黑（熄灭）、奶油白（点亮）、粉色（高亮）。靠逐格翻转，变出翻页时钟、点阵文字、跑马灯与手触涟漪。

纯前端实现，基于 Three.js，无构建步骤，打开即用。

*A three-color flip-disc dot-matrix display (36×16) in the browser. Built with Three.js.*

<p align="center">
  <img src="screenshots/01-clock.png" width="720" alt="翻页时钟模式">
</p>

<p align="center">
  <img src="screenshots/02-text.png" width="230" alt="静态文字">
  <img src="screenshots/03-marquee.png" width="230" alt="跑马灯">
  <img src="screenshots/04-ripple.png" width="230" alt="手触涟漪">
</p>

## 在线预览

无需安装任何东西，浏览器直接打开：

**https://1127075982ak47-dev.github.io/kinetic-flip-display/**

> 提示：首次发布需等 GitHub Pages 完成部署（约 1 分钟）；若暂时打不开可稍等重试。

## 四种模式

| 模式 | 效果 |
| --- | --- |
| 翻页时钟 | `HH:MM` 主显示，冒号每秒闪烁；下排 `TUE` + 粉色秒进度条 |
| 静态文字 | 文字钉在屏上；英文数字走自建点阵字库最清晰，中文自动降采样 |
| 跑马灯 | 长文字逐格翻转、缓慢滚动 |
| 手触涟漪 | 鼠标划过之处翻起粉色，再自动回落 |

## 怎么玩

- 打开后默认进入 **禅模式**：整屏只有装置本身，底部一条极简控制条
- 底部控制条：切换四种模式 / 输入自定义文字 / 展开完整控制台
- 鼠标左键拖拽旋转视角，滚轮缩放
- 「控制台」面板：三面配色与材质、灯光、「深空展墙」预设、翻转动效编排（多款算法）

## 本地运行

无需构建、无外网依赖（Three.js 已内置于 `lib/`）：

```bash
python -m http.server 8080
# 浏览器打开 http://localhost:8080
```

也可以直接双击 `index.html` 打开。

## 技术要点

- **三面三色点阵**：每颗棱柱的三个面 = 三种状态（墨黑 / 奶油白 / 粉），逐格控制停在哪一面
- **稀疏翻转**：每次只翻「值变了」的格子 —— 时钟每秒只动几个格子，安静而克制
- **自建 5×7 点阵字库**：6×8 字符格，英文与数字最清晰；中文经画布采样生成点阵（1~2 字最佳）
- **哑光面料**：roughness ≥ 0.86、metalness = 0 —— 暗场里像一块真正的装置，而不是发亮的屏幕

## 目录结构

```
index.html            单文件应用（结构 + 样式 + 逻辑）
lib/three.min.js      Three.js（本地内置，非 CDN）
lib/OrbitControls.js  视角控制
screenshots/          README 配图
```

---

Made by winfred · 基于 [Three.js](https://threejs.org/)
