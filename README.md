# portfolio

Astro で作る 1ページのエンジニア向けポートフォリオです．
修士学生の現在にも，社会人になった後にも使えるように，表示内容は JSON に集約しています．

## Docker で起動

```bash
docker compose up
```

ブラウザで `http://localhost:4321` を開きます．

依存を更新したときは，必要に応じて Docker image を作り直します．

```bash
docker compose build --no-cache
docker compose up
```

## 普段変更する場所

| 変更したい内容 | 編集するファイル |
| --- | --- |
| 名前，肩書き，自己紹介 | `src/data/site.json` |
| トップの大きな見出しを変える | `src/data/site.json` の `headline` |
| 修士学生から社会人向けの表現に変える | `src/data/site.json` |
| 経歴，学歴，インターン歴を変える | `src/data/site.json` の `timeline` |
| 研究・関心領域を変える | `src/data/site.json` の `research` |
| 技術スタックを変える | `src/data/site.json` の `skillGroups` |
| トップのプロフィール概要を変える | `src/data/site.json` の `profileFacts` |
| GitHub や連絡先を変える | `src/data/site.json` |
| 応募資料のリンクを出す | `src/data/site.json` の `resumeUrl`，`resumeLabel` |
| 作品を追加する | `src/data/projects.json` |
| 作品の担当，期間，状態を変える | `src/data/projects.json` の `role`，`period`，`status` |
| 代表作を先頭で強く見せる | `src/data/projects.json` の `primary` |
| 作品の実画面を追加する | `public/projects/<作品ID>/` と `src/data/projects.json` の `images` |
| 作品の課題，実装，成果を変える | `src/data/projects.json` の `caseStudy` |
| 作品の表示順を変える | `src/data/projects.json` の `order` |
| 作品を一時的に隠す | `src/data/projects.json` の `featured` または `draft` |
| 見た目やレイアウトを変える | `src/pages/`，`src/styles/`，`src/components/` |

作品追加は `src/data/projects.json` の `projects` 配列に 1件追加するだけです．
公開 URL がまだない場合は `liveUrl` を `null` にすると，公開ページへのリンクは表示されません．

## 作品画像

作品画像は `public/projects/<作品ID>/` に置きます．`projects.json` の `images` に，公開パスと画像の説明を追加すると表示されます．画像がない作品は `images` を空配列にしたままにします．

```json
{
  "primary": true,
  "images": [
    {
      "src": "/projects/example/top.webp",
      "alt": "例のアプリの一覧画面",
      "caption": "主要な画面"
    }
  ],
  "caseStudy": {
    "challenge": "解決したい課題",
    "implementation": "実装上の判断",
    "outcome": "得られた成果"
  }
}
```

`primary` を `true` にできる作品は1件までです．

応募資料を掲載する場合は，`site.json` の `resumeUrl` にPDFのURLまたは `/resume.pdf` のような公開パスを設定します．`resumeLabel` もあわせて変更できます．

## データ検証

```bash
docker compose run --rm portfolio npm run validate:data
```

JSON の必須項目不足や URL の形式ミスを Zod で検出します．

## GitHub 連携

`projects.json` の `repo` をもとに GitHub API から README，description，language，topics，repo URL を取得します．
README が取得できた場合は，最初の説明段落を作品説明として使います．
取得に失敗した場合でも，JSON に書いた `title`，`summary`，`tags`，`liveUrl` で表示します．

API 制限が気になる場合は `.env` に `GITHUB_TOKEN` を設定できます．

```bash
GITHUB_TOKEN=github_pat_xxx
```
