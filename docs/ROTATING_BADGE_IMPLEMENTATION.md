# 响应式旋转徽章实现文档 (Responsive Rotating Badge Implementation)

本文档详细介绍了如何在 Next.js + Tailwind CSS 项目中，实现一个基于图片相对位置、自适应缩放的旋转圆形文本徽章效果。

## 1. 核心技术点

- **布局定位**: 使用 CSS `absolute` 绝对定位 + 百分比 (`%`) 坐标，实现相对于父容器（图片）的精准跟随。
- **自适应缩放**: 使用百分比宽度 (`width: 20%`) 和 `aspect-ratio: 1/1`，确保徽章随图片大小等比缩放。
- **SVG 路径文本**: 使用 SVG 的 `<textPath>` 元素，让文字沿着圆形路径排版。
- **CSS 动画**: 使用 Tailwind 的 `animate-[...]` 任意值语法实现无限旋转。

## 2. 实现代码详解

以下是 `HeroSection.tsx` 中的关键实现部分：

### 2.1 父容器设置

首先，图片和徽章的共同父容器需要设置为 `relative`，以便内部的 `absolute` 元素能相对于它定位。

```tsx
<div className="relative w-full max-w-[640px]">
  {/* 主图片 */}
  <Image
    src="/hero/image_1.jpg"
    alt="Hero Image"
    width={640}
    height={427}
    className="rounded-xl shadow-2xl w-full h-auto object-cover"
    priority
  />

  {/* 徽章代码放在这里 */}
</div>
```

### 2.2 徽章容器 (定位与缩放)

这是最关键的部分。我们将像素坐标转换为百分比，以保证响应式效果。

- **计算公式**:
  - `left`: 目标X坐标 / 图片原始宽度 (例如: 115 / 640 ≈ 18%)
  - `bottom`: 目标Y坐标 / 图片原始高度 (例如: 54 / 427 ≈ 12.6%)
- **样式属性**:
  - `pointer-events-none`: 确保鼠标事件穿透徽章，不影响底部图片的交互（如右键保存）。
  - `z-index: 10`: 确保显示在图片上方。

```tsx
<div
  className="absolute flex items-center justify-center pointer-events-none"
  style={{
    left: "18%" /* 水平位置百分比 */,
    bottom: "12.6%" /* 垂直位置百分比 */,
    width: "20%" /* 大小相对于图片宽度的比例 */,
    aspectRatio: "1/1" /* 保持正方形比例 */,
    transform: "translate(-50%, 50%)" /* 将中心点对齐到坐标位置 */,
    zIndex: 10,
  }}
>
  {/* 旋转动画层 */}
  <div className="w-full h-full animate-[spin_10s_linear_infinite]">
    {/* SVG 内容 */}
  </div>
</div>
```

### 2.3 SVG 圆形文本

使用 SVG 绘制一个不可见的圆（`path`），然后让 `text` 沿着这个圆排列。

```tsx
<svg viewBox="0 0 100 100" className="w-full h-full p-2">
  {/* 定义路径 (不可见) */}
  {/* M 50, 50: 移动到中心 */}
  {/* m -37, 0: 向左移动半径距离 (37是半径) */}
  {/* a 37,37 ...: 画两个半圆组成一个整圆 */}
  <path
    id="textPath"
    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
    fill="transparent"
  />

  {/* 文本内容 */}
  <text className="text-[13px] font-bold uppercase tracking-widest fill-black">
    {/* 引用上面的路径 ID */}
    <textPath href="#textPath" startOffset="0%">
      • React Template • Next.js • Tailwind
    </textPath>
  </text>
</svg>
```

## 3. 完整组件示例

```tsx
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative bg-gray-50 overflow-hidden">
      {/* ... 其他布局代码 ... */}

      {/* 图片区域 */}
      <div className="relative w-full max-w-[640px]">
        <Image ... />

        {/* 旋转徽章 */}
        <div
          className="absolute flex items-center justify-center pointer-events-none"
          style={{
            left: '18%',
            bottom: '12.6%',
            width: '20%',
            aspectRatio: '1/1',
            transform: 'translate(-50%, 50%)',
            zIndex: 10
          }}
        >
          <div className="w-full h-full animate-[spin_10s_linear_infinite]">
            <svg viewBox="0 0 100 100" className="w-full h-full p-2">
              <path
                id="textPath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="transparent"
              />
              <text className="text-[13px] font-bold uppercase tracking-widest fill-black">
                <textPath href="#textPath" startOffset="0%">
                  • React Template • Next.js • Tailwind
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* ... */}
    </section>
  );
}
```

## 4. 调整指南

- **调整速度**: 修改 `animate-[spin_10s_linear_infinite]` 中的 `10s` 为其他数值。
- **调整文字**: 修改 `<textPath>` 标签内的文本内容。
- **调整文字大小**: 修改 `<text>` 标签上的 `text-[13px]` 类。注意，因为整个 SVG 是缩放的，这里的 `13px` 是相对于 SVG `viewBox="0 0 100 100"` 的相对大小。
