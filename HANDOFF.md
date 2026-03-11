# 消息页交互动效交付文档

> Figma 设计稿：https://www.figma.com/design/AEMrvhNKhNl6dQ6la39XA5/TRAE准备?node-id=293-3580
> 原型预览：`npm run dev` → http://localhost:5174 （点击消息列表触发动画）

---

## 一、页面图层结构

视口尺寸：**390 × 844**（iPhone 14/15 逻辑分辨率）

| 图层 | 位置 (x, y) | 尺寸 (w × h) | 层级 | 滚动 | 说明 |
|------|------------|-------------|------|------|------|
| nav | (0, 0) | 390 × 88 | 固定 | — | 状态栏 + 导航栏 |
| go | (0, 88) | 361 × 128 | 普通 | 横向 | 快捷入口（新的关注、赞与收藏、评论与弹幕、群通知） |
| avate | (361, 88) | 456 × 120 | 普通 | 横向 | 头像列表（我的日常、安卡、为益、Zoe…） |
| cell | (0, 216) | 390 × 1008 | 普通 | 纵向 | 消息列表 |
| tab | (0, 761) | 390 × 83 | 固定 | — | 底部 Tab 栏 |

- `go` + `avate` 组成**横向滚动区域**，总可滚动宽度 817px
- `cell` 高度 1008px，可见区域 545px，**纵向滚动**
- `nav` 和 `tab` 始终固定，不参与滚动

---

## 二、交互动效

### 触发条件

**点击 `cell`（消息列表）区域**

### 动画 A — `go` 快捷入口缩放消失

| 属性 | 起始值 | 结束值 | 时长 | 缓动 |
|------|--------|--------|------|------|
| transform (scale) | 1 | 0 | 300ms | cubic-out |
| opacity | 1 | 0 | 200ms | cubic-out |

- **缩放中心点**：`10% 100%`（左下角箭头位置，约 x=36px y=128px）
- 缓动函数：`cubic-bezier(0.33, 1, 0.68, 1)`

### 动画 B — `avate` 头像列表左移补位

| 属性 | 起始值 | 结束值 | 时长 | 缓动 |
|------|--------|--------|------|------|
| transform (translateX) | 0 | -361px | 300ms | cubic-out |

- 移动距离 = `go` 图层宽度（361px），精确补齐空出的区域
- 缓动函数：`cubic-bezier(0.33, 1, 0.68, 1)`

### 时序关系

```
0ms         200ms       300ms
|            |           |
|== A.opacity ===|       |
|                        |
|====== A.scale =========|
|====== B.translateX ====|
```

动画 A 和 B **同时开始**，opacity 先于 scale 完成（200ms vs 300ms），产生先淡后缩的视觉层次。

---

## 三、关键 CSS 参数速查

```css
/* go 快捷入口 */
.go {
  transform-origin: 10% 100%;
  transition: transform 300ms cubic-bezier(0.33, 1, 0.68, 1),
              opacity 200ms cubic-bezier(0.33, 1, 0.68, 1);
}
.go-collapsed {
  transform: scale(0);
  opacity: 0;
}

/* avate 头像列表 */
.avate {
  transition: transform 300ms cubic-bezier(0.33, 1, 0.68, 1);
}
.avate-collapsed {
  transform: translateX(-361px);
}
```

---

## 四、资源清单

所有切图位于 `src/assets/`，均为 @2x PNG：

| 文件名 | 实际像素 | 逻辑尺寸 |
|--------|---------|---------|
| nav.png | 780 × 176 | 390 × 88 |
| go.png | 722 × 256 | 361 × 128 |
| avate.png | 912 × 240 | 456 × 120 |
| cell.png | 780 × 2016 | 390 × 1008 |
| tab.png | 780 × 166 | 390 × 83 |
