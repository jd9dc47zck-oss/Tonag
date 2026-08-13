# 薯饼工作室 - 静态网站

## 📁 项目结构
```
shubing-studio/
├── index.html              # 首页（森林篝火背景 + 动态效果 + 弹窗）
├── home.html               # 内页（屋顶跑酷背景 + 10个功能卡片）
├── pages/                  # 10 个功能子页面（含天空动态层）
│   ├── website.html        # 开发网站
│   ├── game.html           # 开发游戏
│   ├── mobile.html         # 制作手机工具
│   ├── pc.html             # 制作电脑工具
│   ├── ad.html             # 广告拍摄
│   ├── movie.html          # 电影拍摄
│   ├── video.html          # 视频剪辑
│   ├── 3d.html             # 3D模型制作
│   ├── shortvideo.html     # 短视频拍摄
│   └── steam.html          # steam单机游戏账号
├── css/
│   ├── main.css            # 全局样式（像素字体、按钮、弹窗、动画）
│   ├── home.css            # 首页样式（森林背景 + 动态层）
│   └── services.css        # 内页/子页面样式（屋顶背景 + 动态层）
├── js/
│   ├── main.js             # 全局弹窗/音效/跳转控制
│   ├── home.js             # 首页交互
│   └── service-page.js     # 子页面表单交互
└── images/
    ├── bg-forest.jpg       # ⬅️ 首页背景（森林篝火，已就位）
    ├── bg-rooftop.jpg      # ⬅️ 内页背景（屋顶跑酷，已就位）
    ├── enter-image.jpg     # ⬅️ 首页进入按钮图（已就位）
    ├── donate-qr.jpg       # ⬅️ "积德行善"二维码（已就位）
    ├── wechat-add.jpg      # ⬅️ "加我微信细聊"二维码（已就位）
    └── icons/              # SVG 像素图标
        ├── grass-block.svg          # 草坪方块纹理（标题/装饰）
        ├── favicon.svg
        └── icon-*.svg               # 10 个服务像素图标
```

## 🎨 动态效果清单
- **首页**：萤火虫飞舞、星星闪烁、篝火烟雾升起、全屏火光脉动、标题草方块纹理浮动、进入按钮上下弹跳 + 四角旋转草方块
- **内页/子页面**：云朵缓缓漂移、鸟群飞过（V 字形像素鸟）、落叶飘落、卡片 hover 抬起发光
- **按钮**：hover 位移 + 发光、active 下沉、8-bit 音效反馈
- **弹窗**：木屋木板质感 + 篝火火星粒子上升

## 🖼️ 文案/图片修改位置
- 首页标题：`index.html` 的 `.home-title`
- 弹窗文字：`index.html` 的 `#modal-beg .modal-body`
- 各子页面提示语：每个 `pages/*.html` 的 `.subpage-title`
- 服务卡片标题/描述：`home.html` 的 `.service-card` 块

## 🚀 启动预览
```bash
cd shubing-studio
python -m http.server 8765
# 浏览器打开 http://localhost:8765/
```

## ✍️ 字体
- 英文：`Press Start 2P`
- 中文：`ZCOOL QingKe HuangYou`
- 草坪方块质感：CSS `background-clip: text` + `grass-block.svg` 纹理
