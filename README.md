# portfolio

Astro で作る 1ページのエンジニア向けポートフォリオです。
修士学生の現在にも、社会人になった後にも使えるように、表示内容は JSON に集約しています。

## Docker で起動

```bash
docker compose up
```

ブラウザで `http://localhost:4321` を開きます。

依存を更新したときは、必要に応じて Docker image を作り直します。

```bash
docker compose build --no-cache
docker compose up
```

## 普段変更する場所

| 変更したい内容 | 編集するファイル |
| --- | --- |
| 名前、肩書き、自己紹介 | `src/data/site.json` |
| 修士学生から社会人向けの表現に変える | `src/data/site.json` |
| GitHub や連絡先を変える | `src/data/site.json` |
| 作品を追加する | `src/data/projects.json` |
| 作品の表示順を変える | `src/data/projects.json` の `order` |
| 作品を一時的に隠す | `src/data/projects.json` の `featured` または `draft` |
| 見た目やレイアウトを変える | `src/pages/`、`src/styles/`、`src/components/` |

作品追加は `src/data/projects.json` の `projects` 配列に 1件追加するだけです。
公開 URL がまだない場合は `liveUrl` を `null` にすると、サイト上では公開準備中として表示されます。

## データ検証

```bash
docker compose run --rm portfolio npm run validate:data
```

JSON の必須項目不足や URL の形式ミスを Zod で検出します。

## GitHub 連携

`projects.json` の `repo` をもとに GitHub API から description、language、topics、repo URL を取得します。
取得に失敗した場合でも、JSON に書いた `title`、`summary`、`tags`、`liveUrl` で表示します。

API 制限が気になる場合は `.env` に `GITHUB_TOKEN` を設定できます。

```bash
GITHUB_TOKEN=github_pat_xxx
```
