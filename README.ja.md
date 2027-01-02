<p align="center">
  <img src="readme/banner.webp" alt="The Binding of Naiwa — 奶蛙的结合" width="100%">
</p>

<p align="center">
  <a href="https://naiwastudio.github.io/naiwa/"><img src="https://img.shields.io/badge/PLAY-naiwastudio.github.io%2Fnaiwa-f6c544?style=for-the-badge&logo=githubpages&logoColor=111111" alt="ブラウザで遊ぶ"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-1.3.15-2f6b5b?style=for-the-badge" alt="バージョン 1.3.15"></a>
  <a href="https://github.com/NaiwaStudio/naiwa/actions"><img src="https://img.shields.io/badge/tests-527%20passing-8fe28a?style=for-the-badge" alt="527 テスト通過"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0--only-3b82f6?style=for-the-badge" alt="GPL-3.0-only"></a>
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <b>日本語</b>
</p>

<p align="center">
  <img src="readme/demo.gif" alt="The Binding of Naiwa — カバー演出とブラウザでのプレイ開始" width="88%">
</p>

## とても奇妙な小さな冒険。

ニウライとメイシュに、小さなナイドウが鳥かごに閉じ込められてしまった。あなたは **ナイワ**。ミルクボトル街から出発し、大笑いを四方に放ち、フロッグジャンプで弾幕をくぐり抜け、**5 章のランダムに組み上がるダンジョン**を突破して子どもを連れ帰ろう。

『The Binding of Isaac』にインスパイアされた、ファン制作のピクセル・ローグライク。HTML / CSS / JavaScript + Canvas だけで動き、インストールもビルドも不要。原作の素材は使っていません。

<p align="center">
  <a href="https://naiwastudio.github.io/naiwa/"><b>🎮 ブラウザですぐ遊ぶ →</b></a><br>
  <sub>PC はキーボード＆マウス、スマホは横向きで左右バーチャルスティック。ローカルに自動セーブされ、次回は「続きから」で再開。</sub>
</p>

| カバー | プレイ画面 |
| --- | --- |
| ![カバー：鳥かごのナイドウに手を伸ばすナイワ、見張るニウライとメイシュ](readme/cover.webp) | ![1 階の開始部屋：マップ、ステータス、アイテム袋](readme/gameplay.webp) |

## 面白いところ

- **5 章・5 ボス** — ミルクボトル街、禁笑劇場、ナイワ仲間運輸所、偽ナイドウ工場、最後の鳥かご。各章に専用の敵・仕掛け・ボス機制があり、最終戦ではニウライとメイシュのダブルボスと戦います。
- **73 種のアイテム＋重ね掛け** — 追尾、分裂、毒笑い、二連射、貫通、反射。5 人の仲間（ネズミ、イヌ、タマゴ、カメ、ウサギ）や衣装クローゼットも。
- **大笑いか、蛙跳びか** — **Q 大笑い**で即座に周囲を吹き飛ばし弾幕を押し返す。**Space フロッグジャンプ**は 0.23 秒無敵＋0.12 秒の硬直。与ダメージで大笑いがチャージされます。
- **あらゆる端末に最適化** — 高画質 / バランス / 省電力の 3 段階を自動で上下、`F3` でレイヤー別パフォーマンス HUD、キーボード・マウス・タッチ両対応、ローカルセーブ。
- **しっかり検証** — **527 件の自動テスト**が戦闘、部屋、経路探索、章の仕掛け、ボス、アイテム、セーブ、サーバー、描画品質をカバー。

## 操作

| アクション | PC | スマホ横向き |
| --- | --- | --- |
| 移動 | `W` `A` `S` `D` | 左スティック |
| 4 方向ショット | 矢印キー／マウス長押し | 右十字スティック |
| フロッグジャンプ | `Space` | 「蛙跳」ボタン |
| 大笑い | `Q` | 「大爆笑」ボタン |
| 爆弾 / 調べる / マップ / ポーズ | `B` / `E` / `M` / `P` or `Esc` | 画面上のボタン |

詳細な数値・敵・ボス行動・アイテム・ショップは **[docs/GUIDE.md](docs/GUIDE.md)**（中国語）へ。

## ローカル実行と検証

```bash
npm ci
npm start            # node server.mjs → http://127.0.0.1:4173
npm test             # 527 テスト
```

- **静的サーバー**：Express 5。Range / HEAD / ETag、gzip・br 圧縮、ディレクトリトラバーサル対策つき（`server.mjs`）。
- **Android ラッパー**：WebView シェルのソースと手順は [android/README.md](android/README.md)。
- **履歴**：[CHANGELOG.md](CHANGELOG.md) · **素材クレジット**：[dist/credits.html](dist/credits.html)

## Naiwa Studio のほかの作品

| プロジェクト | 内容 |
| --- | --- |
| **[NaiWa-Verse](https://github.com/NaiwaStudio/NaiWa-Verse)** | 2,253 点のコレクションを収めたナイワ星図アーカイブ。 |
| **[NaiWa-Wallpaper](https://github.com/NaiwaStudio/NaiWa-Wallpaper)** | Windows / Linux デスクトップアプリ＋Chrome / Edge 新規タブ拡張。 |
| **[naiwa-pixel-stickers](https://github.com/NaiwaStudio/naiwa-pixel-stickers)** | 動く WeChat ピクセルスタンプを作る Codex Skill。 |

笑えたら、リポジトリに ⭐ を。寄付も新規アカウントも不要です。

## ライセンス

オリジナルのゲームコードと Android ラッパーは **GPL-3.0-only**（[LICENSE](LICENSE)）。キャラクター、衣装、アイコン、アニメーション、スクリーンショット、音声、音楽、商標にはそれぞれの権利元があり、コードのライセンスはそれらの素材の利用権を付与しません — 詳細は [dist/credits.html](dist/credits.html)。本作は非公式のファン作品で、ナイワはナイロンのファンによる二次創作です。原キャラクターの権利は元の権利者に帰属します。
