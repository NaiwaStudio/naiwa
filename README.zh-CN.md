<p align="center">
  <img src="readme/banner.webp" alt="奶蛙的结合 · The Binding of Naiwa" width="100%">
</p>

<p align="center">
  <a href="https://naiwastudio.github.io/naiwa/"><img src="https://img.shields.io/badge/立即游玩-naiwastudio.github.io%2Fnaiwa-f6c544?style=for-the-badge&logo=githubpages&logoColor=111111" alt="浏览器直接玩"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/版本-1.3.14-2f6b5b?style=for-the-badge" alt="版本 1.3.14"></a>
  <a href="https://github.com/NaiwaStudio/naiwa/actions"><img src="https://img.shields.io/badge/测试-525%20项通过-8fe28a?style=for-the-badge" alt="525 项测试通过"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/许可-GPL--3.0--only-3b82f6?style=for-the-badge" alt="GPL-3.0-only"></a>
</p>

<p align="center">
  <a href="README.md">English</a> · <b>简体中文</b> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <img src="readme/demo.gif" alt="奶蛙的结合：封面入场与浏览器开局演示" width="88%">
</p>

## 一个非常古怪的小冒险

牛来和美鼠把奶豆关进了牢笼。你扮演 **奶蛙**，从奶瓶街出发，靠大笑攻向四方，用蛙跳穿过弹幕，闯过**五章随机排布的地牢**，把孩子救回家。

受《以撒的结合》启发的非官方同人像素肉鸽，纯 HTML / CSS / JavaScript + Canvas，免安装、免构建、不使用原作素材。

<p align="center">
  <a href="https://naiwastudio.github.io/naiwa/"><b>🎮 浏览器直接玩 →</b></a><br>
  <sub>电脑键盘鼠标，或手机横屏双摇杆；本机自动存档，下次点「继续游戏」接着玩。</sub>
</p>

| 游戏封面 | 实机画面 |
| --- | --- |
| ![封面：奶蛙朝关着奶豆的牢笼伸出手，牛来和美鼠守在旁边](readme/cover.webp) | ![第一层起始房：地图、实时属性与道具背包](readme/gameplay.webp) |

## 好玩在哪

- **五章五 Boss**：奶瓶街、禁笑剧场、奶伴运输站、假奶豆工厂、最后的牢笼，各有专属小怪、机关与关末机制；最终战牛来与美鼠双 Boss 同场。
- **27 种道具 + 叠加流派**：追踪、分裂、毒笑、双发、穿透、反弹，5 个奶伴跟班（奶鼠、奶狗、奶蛋、奶龟、奶兔），还有衣柜时装与贝利亚版奶蛙。
- **大笑与蛙跳**：即时 **Q 大爆笑**清场并推开弹幕；**空格蛙跳** 0.23 秒无敌 + 0.12 秒收招；靠实际伤害给爆笑充能。
- **全设备手感**：高画质 / 均衡 / 省电三档自动升降，`F3` 分层性能面板，键盘、鼠标、触屏双摇杆，本机存档与继续游戏。
- **认真测试**：**525 项自动测试**覆盖战斗、房间连通、寻路、章节机关、Boss、道具、存档、服务器与渲染档位。

## 操作

| 动作 | 电脑 | 手机横屏 |
| --- | --- | --- |
| 移动 | `W` `A` `S` `D` | 左侧虚拟摇杆 |
| 四向射击 | 方向键或按住鼠标 | 右侧十字摇杆 |
| 蛙跳 | `Space` | 「蛙跳」按钮 |
| 大爆笑 | `Q` | 「大爆笑」按钮 |
| 炸弹 / 互动 / 地图 / 暂停 | `B` / `E` / `M` / `P` 或 `Esc` | 屏幕动作按钮 |

完整数值、章节小怪、Boss 招式、道具池与商店规则见 **[docs/GUIDE.md](docs/GUIDE.md)**。

## 运行与检查

```bash
npm ci
npm start            # node server.mjs → http://127.0.0.1:4173
npm test             # 525 项测试
```

- **静态服务**：Express 5，支持 Range / HEAD / ETag、gzip·br 压缩与目录穿越防护（`server.mjs`）。
- **安卓包装**：WebView 外壳源码与构建步骤见 [android/README.md](android/README.md)。
- **更新日志**：[CHANGELOG.md](CHANGELOG.md) · **素材来源**：[dist/credits.html](dist/credits.html)

## 奶蛙工作室的其他作品

| 项目 | 是什么 |
| --- | --- |
| **[奶蛙宇宙 · NaiWa-Verse](https://github.com/NaiwaStudio/NaiWa-Verse)** | 2253 件藏品、13 个星座的奶蛙档案馆。 |
| **[奶蛙壁纸 · NaiWa-Wallpaper](https://github.com/NaiwaStudio/NaiWa-Wallpaper)** | Windows / Linux 桌面客户端 + Chrome / Edge 新标签页扩展。 |
| **[奶家族像素表情包 · naiwa-pixel-stickers](https://github.com/NaiwaStudio/naiwa-pixel-stickers)** | 制作微信动态像素表情的 Codex Skill。 |

如果这款游戏让你笑了一下，去 GitHub 给四个项目各点一颗 ⭐ 吧，不用打赏，也不用注册新账号。

## 开源许可

原创游戏程序与安卓外壳采用 **GPL-3.0-only**（见 [LICENSE](LICENSE)）。角色形象、时装图、图标、动画、截图、语音、音乐及商标各有权利来源，程序许可不授予这些素材的使用权，详见 [dist/credits.html](dist/credits.html)。本作是非官方同人，奶蛙是网友对奶龙的二次创作，原型权利归原权利人。
