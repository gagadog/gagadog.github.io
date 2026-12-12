# gagadog.github.io

个人博客。纯静态：手写 HTML / CSS / 一小段原生 JS，没有框架、没有依赖、没有构建步骤。
推上 `main` 分支后由 GitHub Pages 直接发布 → <https://gagadog.github.io/>

## 结构

```
.
├── index.html              首页（hero + 最新文章 + 项目）
├── blog.html               文章列表（读取 assets/js/posts.js 渲染）
├── projects.html           项目
├── about.html              关于
├── 404.html                404
├── feed.xml                RSS（新增文章后手动加一条 item）
├── robots.txt
├── .nojekyll               跳过 Jekyll
├── assets/
│   ├── css/style.css       全部样式（深色 / 浅色两套变量）
│   ├── js/posts.js         文章清单 ← 加文章时改这里
│   ├── js/site.js          主题切换、移动菜单、列表渲染、阅读进度
│   └── favicon.svg
└── posts/
    └── *.html              一篇文章一个文件
```

## 写一篇新文章

1. 复制任意 `posts/*.html`，改名（建议 `英文短标题.html`），替换标题、日期、正文。
   - 正文放在 `<div class="prose">` 里，支持 `h2 / h3 / p / ul / ol / blockquote / pre>code / table / img / hr`。
   - 记得把文章页里的 `../assets/...`、`../blog.html` 保持相对路径不变。
2. 在 `assets/js/posts.js` 数组**最前面**加一条：

```js
{
  title: "文章标题",
  url: "posts/your-slug.html",
  date: "2026-12-20",
  read: 8,                          // 预估阅读分钟数
  tags: ["Miyoo Flip", "移植"],
  excerpt: "列表里显示的两三行摘要。"
}
```

3. 在 `feed.xml` 里复制一个 `<item>` 改掉标题、链接、日期（RFC 822 格式）。

首页只显示最新 3 篇，`blog.html` 显示全部；都按 `date` 自动倒序，无需手动排序。

## 本地预览

```bash
python -m http.server 8000
# 打开 http://localhost:8000/
```

## 换配色

所有颜色都在 `assets/css/style.css` 顶部的 CSS 变量里，
深色在 `:root`，浅色在 `html[data-theme="light"]`。
换掉 `--accent` 就能整体换掉主色调。

## 部署

```bash
git add -A
git commit -m "站点更新"
git push
```

Pages 设置：分支 `main`、目录 `/ (root)`。
