# DESIGN.md — 个人作品集设计规范

> 基于「上一版」深色 + 奶黄方向沉淀。原则：**克制、现代、耐看，像真实设计作品而非生成式模板**。
> 标注「现状 → 规范」处表示当前代码与本规范有差异，待你确认后再对齐代码。规范唯一真源：`src/styles/tokens.css`。

## 0. 设计基调
- 深色基底 + 奶黄文字的高对比、安静、编辑化气质。
- **避坑红线**：① 不用紫→青→粉满屏渐变当默认装饰；② 不用 ≥16px 的大圆角堆叠卡片；③ 强调色小面积、低频使用，让作品图和文字层级说话。

---

## 1. 颜色 Token

### 1.1 基底 / 文字（保留不变）
| Token | 值 | 用途 |
|---|---|---|
| `--color-bg` | `#08080F` | 页面背景 |
| `--color-bg-elevated` | `#0E0E1C` | 抬升面（卡片底、占位块） |
| `--color-ink` | `#F2ECDD` | 主文字（奶黄） |
| `--color-muted` | `rgba(242,236,221,0.58)` | 次级文字 / 标签 |
| `--color-line` | `rgba(242,236,221,0.14)` | 发丝分隔线（新增，替代偏蓝的玻璃线做正文分隔） |

### 1.2 玻璃 / 叠层
| Token | 值 | 用途 |
|---|---|---|
| `--color-glass` | `rgba(255,255,255,0.05)` | 玻璃卡填充 |
| `--color-glass-line` | `rgba(255,255,255,0.12)` | 玻璃描边 |
| `--color-overlay` | `rgba(8,8,15,0.62)` | Hero 视频/图片暗化遮罩 |

### 1.3 强调色（**收敛**）
现状是三色渐变 `--gradient-accent` 被当默认。规范改为**单一强调主色 + 仅限高光时刻的渐变**：

| Token | 值 | 规则 |
|---|---|---|
| `--color-accent` | `#46E5D8`（青） | **唯一交互主色**：链接 hover、焦点、关键数字、CTA 边框 |
| `--color-accent-2` | `#FF3D81`（品红） | 仅用于「点击/激活」的错位投影等极少数瞬时反馈 |
| `--gradient-accent` | `linear-gradient(120deg,#8B6CFF,#46E5D8 60%,#FF6FB5)` | **限用**：整站最多 1 处（如 Hero 主 CTA 或联系页大字），不得作为卡片/图标默认底色 |

> 现状 → 规范：导航 logo、数据数字、能力卡图标、项目卡此前用渐变；规范要求改为 `--color-ink` 或 `--color-accent` 小面积点缀。

### 1.4 暗/亮双模映射（见 §9）
所有颜色以语义 token 引用，切换主题时只换 token 值，不改组件。

---

## 2. 字体层级
- 展示/正文：`Sora`（`--font-display`）；标签/数据/编号：`Space Mono`（`--font-mono`）。

| 层级 | Token | 字号 | 字重 | 字距 | 用途 |
|---|---|---|---|---|---|
| Display | `--text-display` | `clamp(3rem,11vw,9rem)` | 800 | -0.04em | Hero / 联系页大字 |
| H2 | `--text-h2` | `clamp(1.8rem,4vw,3.2rem)` | 700 | -0.02em | 区块标题 |
| H3 | `--text-h3` | `clamp(1.5rem,2.6vw,2.1rem)` | 700 | -0.02em | 卡片标题 / 关于头条 |
| Lead | `--text-lead` | `clamp(1.05rem,1.5vw,1.3rem)` | 400 | 0 | Hero 副文 / 引文 |
| Body | `--text-body` | `clamp(0.95rem,1.05vw,1.1rem)` | 400 | 0 | 正文，行高 1.6 |
| Eyebrow/Label | `--text-eyebrow` | `0.72rem` | 400/700 mono | 0.16–0.18em | 大写标签、meta、编号 |

规则：标题行高 0.9–1.25；正文 ≤ 60–70 字符宽；mono 标签一律大写 + 宽字距。

---

## 3. 间距系统
4px 基准网格，组件内沿用 `clamp()` 做流式：

| Token | 值 | 用途 |
|---|---|---|
| `--gutter` | `clamp(20px,4.5vw,72px)` | 页面左右边距 |
| `--section-pad` | `clamp(80px,12vh,160px)` | 区块上下留白 |
| `--maxw` | `1320px` | 内容最大宽度，居中 |
| 卡片内边距 | 22–30px | 见 §6 |
| 元素间距档位 | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 72 | 仅用这些值，禁止随意数值 |

圆角（**收紧**，避免模板感）：

| Token | 现状 → 规范 |
|---|---|
| `--radius` | `20px` → **`14px`**（卡片/玻璃面板） |
| `--radius-sm` | `12px` → **`10px`**（图标块、小元素） |
| `--radius-pill` | 新增 `999px`（仅 Tag / 圆形按钮） |

---

## 4. 导航规范
- 固定顶栏，左 logo / 中锚点导航 / 右「联系」按钮；背景上→下渐隐到透明，不加重玻璃。
- 链接：mono 大写 + 宽字距，`--color-muted` → hover `--color-ink`，过渡 `--speed`。
- 当前锚点用 `--color-accent` 细下划线指示（2px，从 0 展开）。
- ≤760px：隐藏中部导航，logo + 联系按钮保留；后续可加抽屉菜单。
- 焦点：键盘 Tab 必须可见 `:focus-visible`（见 §11）。

---

## 5. 按钮规范
三种层级，统一 mono 大写文案、`--radius-pill`、过渡 `transform/border/color`：

| 类型 | 样式 | 用途 |
|---|---|---|
| Primary | 文字 `--color-ink`，描边 `1px --color-accent`；hover 边框加亮 + `translateY(-2px)` | 主行动（查看作品） |
| Secondary | 描边 `1px --color-glass-line`，透明底；hover 边框 → `--color-accent` | 次行动 |
| Ghost / Link | 无边框，文字 `--color-muted` → hover `--color-ink` | 文内链接、页脚 |

- **限用渐变实底按钮**：整站 ≤1 处（Hero 主 CTA），文字用深色 `#0A0A12`。
- 内边距 `14px 26px`；图标与文字间距 8px；禁用态 `opacity:.5; pointer-events:none`。
- 现状 → 规范：「查看作品」当前为渐变实底，保留为唯一渐变按钮即可。

---

## 6. 卡片规范
- 结构：封面（`aspect-ratio` 固定）→ 内容区（标题 H3 + meta 行）。
- 容器：`--color-glass` + `1px --color-glass-line` + `backdrop-filter: blur(12px)`，圆角 `--radius`(14px)。
- 阴影：默认无，hover 才出 `0 30px 60px rgba(0,0,0,.45)`。
- 悬停交互：**克制 3D 倾斜**（≤8°，见 `use-pointer-tilt.js`）+ 光晕跟随；`prefers-reduced-motion` 下取消倾斜，仅保留边框/阴影变化。
- 封面占位：用作品自身色（`projects.js` 的 `gradient`/`image`），**不套用紫色品牌渐变**。
- meta：mono 大写类别 + `--color-accent` 年份。

---

## 7. Tag / Badge 规范
- 形状：`--radius-pill`，内边距 `6px 12px`，`1px --color-glass-line` 描边，透明底。
- 文字：mono `0.7rem`，`--color-muted`，大写或原文小写统一一种。
- 语义色（小面积）：默认中性；「在接洽 / 开放档期」用 `--color-accent` 实心圆点 + 文字。
- 禁止：彩色实底大圆角 badge（模板感来源）。Badge 只描边或单点，不堆色块。

---

## 8. 表单与 CTA 规范
- 输入框：透明底，下边框 `1px --color-glass-line`，聚焦下边框 → `--color-accent`；标签用 mono 小写置于上方。圆角仅 `--radius-sm`。
- 占位文字 `--color-muted`；错误态边框/文字用 `--color-accent-2`（品红），并给出**具体、可操作**的提示文案（如「邮箱格式不对，应包含 @」），不道歉、不模糊。
- 主 CTA（联系页大字）：`--text-display`，默认 `--color-ink`，hover/active/focus → `--color-accent` 文字 + `5px 5px 0 --color-accent-2` 错位投影（沿用现状）。
- CTA 文案：动词明确、首尾一致（按钮「说声你好」→ 反馈「已发送」），句子化、无填充词。

---

## 9. 暗黑模式规则
- **深色为默认主题**（站点本体）。语义 token 已就绪，提供亮色映射以备切换：

| 语义 | 暗（默认） | 亮 |
|---|---|---|
| bg | `#08080F` | `#F4F2EC` |
| ink | `#F2ECDD` | `#161310` |
| muted | `rgba(242,236,221,.58)` | `rgba(22,19,16,.6)` |
| line | `rgba(242,236,221,.14)` | `rgba(22,19,16,.12)` |
| accent | `#46E5D8` | `#1E8E84`（亮底降明度保对比） |

- 实现：`:root` 存暗色，`:root[data-theme="light"]` 覆写；尊重 `prefers-color-scheme` 做初值。
- 切换不改组件结构，只换 token。图片/作品色在两主题下都需 ≥4.5:1 文本对比。

---

## 10. 响应式规则
断点（移动优先）：

| 断点 | 行为 |
|---|---|
| 基础 (≤480) | 单列；Display 降到 `clamp` 下限；隐藏顶栏中部导航；关闭指针视差与玻璃悬停 |
| ≤760 | 导航收起；项目/优势网格转单列或双列；数据指标 2 列 |
| ≤860 | 关于区左右栏转上下堆叠 |
| ≥1320 | 内容锁 `--maxw` 居中，两侧留白增长 |

- 网格用 `repeat(auto-fit,minmax(...))` 自适应，不写死列数。
- 触控设备（`pointer:coarse`）不触发 3D 倾斜与光晕跟随。
- 字号、间距全部 `clamp()` 流式，避免断点跳变。

---

## 11. 动效原则
- **强度：低—中。** 服务内容，不炫技；宁少勿滥（少即是多）。
- 统一缓动 `--ease-out: cubic-bezier(.16,1,.3,1)`，时长 `--speed: 0.4s`（微交互 0.2–0.4s，入场 0.6–1s）。
- 允许：入场渐显/上移、滚动触发一次性 reveal、hover 微交互（边框/位移/光晕）、Hero 轻视差（≤6°）、卡片 3D 倾斜（≤8°）。
- 禁止：循环跳动的装饰动画、视差叠加过多、超过 1 个"主舞台"动效同时进行。
- **无障碍**：`prefers-reduced-motion: reduce` 时关闭所有位移/视差/倾斜，仅保留不引起眩晕的透明度变化；焦点 `:focus-visible` 用 `2px --color-accent` 描边 + offset。

---

## 附：现状与规范的差异清单（待确认后改代码）
1. 三色紫渐变从「默认装饰」降为「限用 1 处」；交互主色统一为青 `--color-accent`。
2. 圆角 `20/12` → `14/10`，新增 `--radius-pill`。
3. 导航 logo、数据数字、能力卡图标去渐变，改 `--color-ink` / 小面积青。
4. 新增 `--color-line` 做正文发丝分隔，替代偏蓝的玻璃线。
5. 补全亮色主题 token 映射（当前仅暗色）。

> 以上 1–5 在你确认后我再同步到 `tokens.css` 与各组件；未确认前不改代码。
