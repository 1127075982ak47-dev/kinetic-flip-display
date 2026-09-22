# Kinetic Flip Display

**36 × 16 三色翻转点阵屏 —— 一块长在浏览器里的数字装置。**

576 颗三棱柱，每颗都能停在三个面上：**哑光黑**是熄灭，**奶油白**是点亮，一抹**粉色**是高亮。
走一秒，它只翻动两三格；你划过的鼠标，会留下粉色的涟漪。

*A 36×16 tricolor flip-disc dot-matrix display, living in the browser. Built with Three.js — no build step, no dependencies.*

<p align="center">
  <img src="https://img.shields.io/badge/Three.js-r128-5b8cff" alt="Three.js r128">
  <img src="https://img.shields.io/badge/dependencies-none-38bdf8" alt="dependencies none">
  <img src="https://img.shields.io/badge/build-none-f0997b" alt="no build step">
</p>

<p align="center">
  <img src="screenshots/demo-clock.gif" width="760" alt="翻页时钟：走一秒，只翻动几格">
</p>

<p align="center">
  <a href="https://1127075982ak47-dev.github.io/kinetic-flip-display/"><b>在线试玩 →</b></a>
</p>

## 亮点

| | |
| --- | --- |
| **三面三色，是翻出来的** | 每颗棱柱三个面 = 三种物理状态（墨黑 / 奶油白 / 粉）。颜色不是贴图，是「翻」出来的 |
| **稀疏翻转** | 只翻「值变了」的格子 —— 时钟走一秒只动两三颗，像水面只在有风处起皱 |
| **20 款翻转编排** | 波浪 / 雨滴 / 涟漪 / 螺旋……同一块屏，换一种呼吸方式 |
| **手触涟漪** | 鼠标划过之处，粉色潮水般翻起，又缓缓退去 |
| **哑光面料** | roughness ≥ 0.86 / metalness = 0 —— 暗场里它像一块真装置，而不是一张发光的屏幕 |
| **自建点阵字库** | 5×7 字库 + 6×8 字符格，英文数字棱角分明；中文走画布采样，1~2 字最佳 |

<p align="center">
  <img src="screenshots/demo-ripple.gif" width="760" alt="鼠标划过，粉色涟漪翻涌">
</p>

## 灵感

来自老式机场与火车站的**翻转点阵屏（Flip-Disc）** —— 成百上千片机械翻板在暗场里哗啦作声，把时间与目的地翻出机械质感。
这个作品想复刻的不是「显示」，而是那种**每一格翻动都有重量**的实体感。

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
- 「控制台」面板：三面配色与材质、灯光、「深空展墙」预设、翻转动效编排（20 款算法）

## 本地运行

无需构建、无外网依赖（Three.js 已内置于 `lib/`）：

```bash
python -m http.server 8080
# 浏览器打开 http://localhost:8080
```

也可以直接双击 `index.html` 打开。

## 技术要点

- **三面三色点阵**：每颗棱柱的三个面 = 三种状态，逐格控制停在哪一面
- **稀疏翻转**：每次只翻「值变了」的格子 —— 时钟每秒只动几个格子，安静而克制
- **自建 5×7 点阵字库**：6×8 字符格，英文与数字最清晰；中文经画布采样生成点阵（1~2 字最佳）
- **哑光面料**：roughness ≥ 0.86、metalness = 0 —— 暗场里像一块真正的装置，而不是发亮的屏幕

## 目录结构

```
index.html             单文件应用（结构 + 样式 + 逻辑）
lib/three.min.js       Three.js r128（本地内置，非 CDN）
lib/OrbitControls.js   视角控制
screenshots/           README 配图（含动态演示）
```

<details>
<summary>更多静态画面</summary>

<p align="center">
  <img src="screenshots/01-clock.png" width="720" alt="翻页时钟">
</p>

<p align="center">
  <img src="screenshots/02-text.png" width="236" alt="静态文字">
  <img src="screenshots/03-marquee.png" width="236" alt="跑马灯">
  <img src="screenshots/04-ripple.png" width="236" alt="手触涟漪">
</p>

</details>

---

Made by winfred · Built with [Three.js](https://threejs.org/)
