# wowoland-site

山西曜启星图科技有限公司官网，线上地址 https://yaoqixingtutech.com 。wowowkeiji.com、yaoqixingtu.com、yaoqixingtu.cn、yaoqixingtutech.cn 为跳转站（见 `tools/make-redirect.mjs`）。

纯静态站点，中英双语（中文在根目录，英文在 `/en/`），由 GitHub Pages 从 `main` 分支的 `docs/` 目录发布。

## 修改与发布

1. 公司信息（邮箱、电话、信用代码、地址）在 `src/site.mjs`，改一处全站生效；电话留空时不显示。
2. 页面文案在 `src/pages.mjs`，导航与页脚在 `src/layout.mjs`，样式在 `assets/css/site.css`。
3. 运行 `node build.mjs` 重新生成 `docs/`，提交并推送即发布。

本地预览：`python3 -m http.server 8611 --directory docs`，打开 http://localhost:8611 。

## 图片

`assets/img/` 下的产品图目前是 Wowoland 网页试玩版截图（占位），替换同名文件后重新构建即可。
