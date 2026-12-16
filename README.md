# 云岚本草（YUNLAN HERBAL）· 东方草本品牌视觉官网模板

这是一个已完成**企业信息全面脱敏**、**全本地化图像资源重构**、**多端可读性与布局修复**，并针对 **GitHub Pages** 免费托管完成适配的 React + Vite + Tailwind CSS 响应式品牌官网模板。

## 核心工程与视觉改进

1. **彻底消除第三方图床 503 破图与加载阻塞**
   - 移除原项目中上百处不稳定外部图床链接及外部字体阻塞请求；
   - 全部概念产品图、山谷风貌图与展厅空间图均转为轻量本地 WebP 资源（位于 `public/images/`，共 8 张主图 + 2 枚高清矢量 SVG 标识，总体积不足 1 MB）。
2. **修复移动端与浅底白字可读性问题**
   - 为全屏大图板块统一增加渐变遮罩（Scrim），解决浅色背景下白色标题难以辨认的问题；
   - 修复首页轮播切换标题重叠、弹窗底部文字被按钮遮挡、参数表头折行及图片容器高度塌陷问题。
3. **适配 GitHub Pages 静态部署与 CI/CD 自动化**
   - `vite.config.ts` 配置 `base: './'`，兼容任意子路径托管；
   - `src/main.tsx` 采用 `HashRouter`，解决静态主机二级路由刷新 404 问题；
   - 新增 `.github/workflows/deploy.yml`，推送代码至 `main` 分支后由 GitHub Actions 自动执行类型检查、构建打包与 Pages 发布。
4. **完整脱敏说明**
   - 页面内的品牌名称（云岚本草）、产品定价、联系方式、服务标准与案例人物均为概念演示占位，不包含任何真实企业的未公开商业信息或资质文件。

## 技术栈

- React 19 + TypeScript
- Vite 6 + Tailwind CSS v4
- React Router v7 (`HashRouter`) + Motion
- GitHub Actions + GitHub Pages
