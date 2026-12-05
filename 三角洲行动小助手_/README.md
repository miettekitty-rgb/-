# 三角洲行动小助手

一个使用 HTML、CSS 和 JavaScript 编写的静态展示页，包含游戏介绍、干员分工、武器装备和新手攻略。页面内置一个离线助手，用于查看四条预设攻略。

## 本地打开

1. 将项目下载并解压到同一个文件夹，保留 `assets/` 目录及其中的文件。
2. 用浏览器打开 [index.html](index.html)。
3. 通过顶部导航跳到对应板块。手机端可先打开菜单。

直接打开页面即可使用，无需安装依赖或启动后端。

## 使用离线助手

1. 点击页面右下角的小助手图标，打开聊天窗口。
2. 点击欢迎消息下方的快捷问题，查看新手入门、干员分工、枪械配件或撤离技巧。也可以输入与快捷问题相同的文字，按 **Enter** 发送。**Shift + Enter** 可换行。
3. 点击窗口右上角的重置按钮，清空对话并重新显示快捷问题。也可以展开窗口，或按 **Esc** 关闭。

离线演示仅提供预设回复，输入其他问题时会提示返回快捷选项。

## 项目文件

| 文件 | 用途 |
| --- | --- |
| `index.html` | 页面入口和展示内容 |
| `styles.css` | 页面布局、样式和移动端适配 |
| `main.js` | 导航、移动端菜单和滚动交互 |
| `assistant.js` | 助手窗口、快捷问题和离线回复 |
| `assets/` | 页面使用的图片和图标 |

## 可选部署到 GitHub Pages

1. 将项目文件上传到仓库，确保 `index.html` 和 `assets/` 位于发布分支的根目录。
2. 打开仓库的 **Settings → Pages**，在 **Build and deployment** 下选择 **Deploy from a branch**。
3. 选择包含项目文件的分支（例如 `main`）和 **/(root)**，然后点击 **Save**。
4. 部署完成后，在 **Settings → Pages** 打开站点链接。启用 Pages 前请确认站点内容可以公开访问。

[GitHub Pages 发布源配置文档](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
