<p align="center">
  <img src="readme/banner.webp" alt="The Binding of Naiwa — 奶蛙的结合" width="100%">
</p>

<p align="center">
  <a href="https://naiwastudio.github.io/naiwa/"><img src="https://img.shields.io/badge/PLAY-naiwastudio.github.io%2Fnaiwa-f6c544?style=for-the-badge&logo=githubpages&logoColor=111111" alt="Play in browser"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-1.3.15-2f6b5b?style=for-the-badge" alt="Version 1.3.15"></a>
  <a href="https://github.com/NaiwaStudio/naiwa/actions"><img src="https://img.shields.io/badge/tests-527%20passing-8fe28a?style=for-the-badge" alt="527 tests passing"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0--only-3b82f6?style=for-the-badge" alt="GPL-3.0-only"></a>
</p>

<p align="center">
  <b>English</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <img src="readme/demo.gif" alt="The Binding of Naiwa — cover animation and starting a run in the browser" width="88%">
</p>

## A very strange little adventure.

Niu Lai and Mei Shu have locked little Nai Dou in a cage. You are **Naiwa** — start at Milk Bottle Street, fire laughter in four directions, frog-jump through bullet patterns, and fight through **five chapters of a procedurally arranged dungeon** to bring the kid home.

A fan-made pixel roguelike inspired by *The Binding of Isaac*, built with plain HTML / CSS / JavaScript + Canvas. No install, no build step, no original assets from the inspiration.

<p align="center">
  <a href="https://naiwastudio.github.io/naiwa/"><b>🎮 Play now in your browser →</b></a><br>
  <sub>Desktop keyboard & mouse, or landscape phone with dual virtual sticks. Auto-saves locally — choose “Continue” next time.</sub>
</p>

| Cover | Gameplay |
| --- | --- |
| ![Cover art: Naiwa reaches for Naidou's cage while Niu Lai and Mei Shu guard it](readme/cover.webp) | ![First floor starter room with map, live stats and item bag](readme/gameplay.webp) |

## Why it is fun

- **5 chapters, 5 bosses** — Milk Bottle Street, Laughterless Theatre, Companion Transit, Fake Naidou Factory and The Last Cage, each with its own enemies, hazards and boss mechanics; Niu Lai and Mei Shu can fight together in the finale.
- **73 items + stacks** — piercing, splitting, poison laugh, double shot, bounce, plus 5 companions (milk mouse, dog, egg, turtle, rabbit) and costume wardrobe unlocks.
- **Laugh or jump** — instant **Q Big Laugh** clears space and pushes bullets away; **Space frog-jump** gives 0.23 s of i-frames + 0.12 s recovery; charge it by dealing damage.
- **Built for every device** — three quality tiers with automatic up/down switching, `F3` layered performance HUD, keyboard / mouse / touch controls, local save & continue.
- **Verified** — **527 automated tests** cover combat, rooms, pathfinding, chapters, bosses, items, saves, server and rendering quality tiers.

## Controls

| Action | Desktop | Phone (landscape) |
| --- | --- | --- |
| Move | `W` `A` `S` `D` | Left virtual stick |
| Shoot (4-way) | Arrow keys or hold mouse | Right D-pad stick |
| Frog jump | `Space` | 「蛙跳」button |
| Big laugh | `Q` | 「大爆笑」button |
| Bomb / Interact / Map / Pause | `B` / `E` / `M` / `P` or `Esc` | On-screen action buttons |

Full mechanics, enemies, boss patterns, items and shop math: **[docs/GUIDE.md](docs/GUIDE.md)** (Chinese).

## Run locally

```bash
npm ci
npm start            # node server.mjs → http://127.0.0.1:4173
npm test             # 527 tests (battle, rooms, bosses, saves, server, …)
```

- **Static server**: Express 5 with Range / HEAD / ETag / gzip·br compression and path-traversal protection (`server.mjs`).
- **Android wrapper**: WebView shell source and build steps in [android/README.md](android/README.md).
- **History**: [CHANGELOG.md](CHANGELOG.md) · **Asset credits**: [dist/credits.html](dist/credits.html)

## More from Naiwa Studio

| Project | What it is |
| --- | --- |
| **[NaiWa-Verse](https://github.com/NaiwaStudio/NaiWa-Verse)** | 2,253-asset Naiwa star atlas, origin chronicle and provenance ledger. |
| **[NaiWa-Wallpaper](https://github.com/NaiwaStudio/NaiWa-Wallpaper)** | Windows / Linux desktop client + Chrome / Edge new-tab extension with 135 wallpapers. |
| **[naiwa-pixel-stickers](https://github.com/NaiwaStudio/naiwa-pixel-stickers)** | Codex Skill for making animated WeChat pixel stickers of the Naiwa family. |

If the game makes you laugh, drop a ⭐ on the repos — no donation, no new account.

## Licence

Original game code and Android wrapper are licensed under **GPL-3.0-only** (see [LICENSE](LICENSE)). Character designs, costumes, icons, animations, screenshots, voices, music and trademarks have their own sources and licences; the code licence does not grant rights to those assets — see [dist/credits.html](dist/credits.html). Naiwa is a fan re-creation of Nailong; rights to the original character belong to the original rights holders.
