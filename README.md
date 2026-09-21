# Inner Arts

一个基于 `Astro + React + Tailwind CSS` 的静态个人博客原型，方向是偏作品集与知识库气质的深色站点。

## 技术栈

- `Astro`
- `React`
- `Tailwind CSS`

## 本地开发

```bash
npm install
npm run dev
```

默认开发地址：

```text
http://localhost:4321
```

## 生产构建

```bash
npm run build
```

构建产物输出到：

```text
dist/
```

## 部署建议

推荐直接部署到 `Cloudflare Pages`：

- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

## 站点结构

- `src/pages/index.astro`: 首页
- `src/pages/writing/`: 文章列表与详情页
- `src/pages/projects/`: 项目页
- `src/pages/about/`: 关于页
- `src/data/site.ts`: 文章、项目、社交链接等内容数据

## 后续可继续扩展

- 接入 Markdown / MDX 文章源
- 替换占位内容为真实项目与文章
- 绑定自定义域名
- 增加 RSS、标签、专题索引

## 相关文章

- [Inner Arts：一次深色个人博客的早期实验](https://blog.liangfeng.net.cn/posts/inner-arts-blog/)
