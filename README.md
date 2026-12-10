# Zixuan Zhou — Personal Website

A static academic website built with HTML, CSS, and JavaScript. No build step or external dependencies are required.

## Local preview

```sh
python3 -m http.server 8000
```

Open http://localhost:8000.

## GitHub Pages

Upload these files and the `assets` directory to the root of your `username.github.io` repository. In the repository settings, enable Pages from the `main` branch and the `/ (root)` folder.

## Updating the site

- Edit `index.html` for the page content, `styles.css` for its appearance, and `script.js` for interactions.
- Replace `assets/portrait.jpg` to update the profile photo.
- Replace `assets/cv.pdf` to update the downloadable CV. The download button is a regular HTML link and works without JavaScript.

Research 标题和翻页栏在研究区域内固定于站点导航下方，离开该区域后退出。手机宽图保留可读尺寸，提供横向滑动提示，放大链接保留在图下方。

第一、第三张 overview 调整了节点与连线的纵向间距，保持文字、字号及风格；第二张 QEC 图的内容与布局保持原样，底色统一为白色；三张图外层均不添加上下内边距。

第三项 Research 顶部显示期刊年份、链接至 DOI 的正式论文题目，以及普通文字作者名单；底部仅保留研究署名。

当前研究介绍聚焦 LLM-assisted compilation、rewrite discovery、equality saturation 和可扩展张量图优化。SSTA 是当前 case study；VGA LCD 的 19.3× GPU 执行加速和 538× 重写搜索加速仍保留原有表述。`assets/ssta-overview.svg` 保留原有双面板和节点连线布局，输入及输出标注改为通用张量图流程，并注明 SSTA case study；文件名保留以兼容现有引用。
