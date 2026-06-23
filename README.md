# 个人作品集网站

森 YUKI 的个人作品集，深色 + 奶黄、克制现代风格。Next.js + TypeScript + Tailwind CSS v4。

## 快速开始
```bash
cd frontend
npm install
npm run dev      # 预览 http://localhost:3000
npm run build    # 生产构建
npm run start    # 运行构建产物
```
环境要求：Node ≥ 18（开发用 Node 24 / npm 11）。

## 功能列表
- 5 个页面：首页 / 关于 / 作品 / 文章 / 联系（App Router）
- 全局导航栏 + 页脚、暗黑模式切换（默认暗色，跟随系统 + 记忆选择）
- SEO 基础 metadata（title 模板 / OpenGraph / Twitter / robots）
- 可复用组件：SectionHeading / ButtonLink / Tag / Stat / ProjectCard / ArticleCard / Hero / StrengthsGrid
- 全站移动优先响应式

## 配置说明
- 设计 token（颜色/字体/圆角）在 `src/app/globals.css` 的 `@theme` 与语义变量，遵循 `DESIGN.md`，是样式唯一真源。
- 内容数据在 `src/data/`（profile / projects / writing / strengths），替换文案只改这里；类型在 `src/types/content.ts`。
- 站点元信息与导航在 `src/lib/site.ts`。
- 静态素材放 `public/`，见 `public/README.md`。

## 项目结构
```
src/
  app/         布局 + globals.css + 5 个页面路由
  components/  导航/页脚/主题/卡片/Hero 等，ui/ 为基础原子组件
  data/        内容数据（与视图分离）
  types/       TS 类型
  lib/         站点配置
```

## 设计规范
见 `DESIGN.md`（颜色/字体/间距/导航/按钮/卡片/Tag/表单/暗黑/响应式/动效）。

## 变更日志
见根目录 `../project-context.mdc`。
