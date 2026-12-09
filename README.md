# PixelStreet · 像素街景动效

把分层背景和动态道具画在同一街景坐标系。桌面两侧分别裁出街区，缩放时招牌、猫灯牌和售货机随墙面一起变换。窄屏在榜单上方显示街景裁切。支持视差、雨丝、屏幕亮灭、倒影和减少动态效果。

## 使用

将脚本放进静态目录并在 DOM 中提供 `.ratings-page` 与包含 canvas 的 `.ratings-night-market`。评分模块的 HTML 和 CSS 已提供所需结构。街景目录为 `public/media/ratings-market/`，需要以下素材。

- 将作者包的 `far-buildings.png`、`back-buildings.png`、`foreground.png` 放入街景目录。作者为 Luis Zuno (Ansimuz)，项目有分层、裁切与光效改动。[原版街景](https://opengameart.org/content/cyberpunk-street-environment) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- 将 mhatfield 的 `japaneseDarkOnFilled.png`、`japaneseDarkOffFilled.png` 分别命名为 `vendor-on.png`、`vendor-off.png`，放进同一目录。[售货机 CC0 素材](https://opengameart.org/content/ten-unique-vending-machines-100px-with-variations-and-snacks)
- `public/media/ratings-neon-skyline.webp` 为可选肖像源。替换时可在脚本里调整画面裁剪区域。

作者素材由各自页面提供，本仓库收录绘制与交互代码。

## 许可

原创代码采用 [MIT](LICENSE)，允许使用、修改和再分发。第三方依赖及另行下载的素材按各自许可使用。
