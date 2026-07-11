# portfolio

Next.js App Routerで作る，バックエンド・インフラエンジニア志望の就活用ポートフォリオです．表示内容は `src/data/portfolio.json` に集約し，ZodとJSON Schemaで検証します．

## Dockerで起動

```bash
docker compose up --build
```

`http://localhost:4321` を開きます．

## 主な編集箇所

- プロフィール，技術，就業・インターン経験，研究: `src/data/portfolio.json`
- FitLogの設計・機能・問題解決: `src/data/portfolio.json` の `fitlog`
- その他の制作物: `src/data/portfolio.json` の `otherProjects`
- レイアウト: `src/components/` と `src/app/globals.css`
- OGPのテキストメタデータ: `src/app/layout.tsx`

作品画像は `public/projects/<作品ID>/` に置き，`images` にパスとaltを追加できます．現在は画像を表示せず，偽のモック画像も使用していません．

## 就業・インターン経験を追加

`src/data/portfolio.json` の `workExperiences` に1件追加すると，画面に自動表示されます．

```json
{
  "id": "example-intern",
  "organization": "○○株式会社",
  "type": "短期インターン",
  "period": "2025年8月 / 5日間",
  "summary": "Web APIの開発に参加しました．",
  "highlights": ["チーム開発を経験", "コードレビューに参加"],
  "technologies": ["Go", "PostgreSQL"],
  "url": null
}
```

`id` は英小文字・数字・ハイフンで一意にします．`url` がない場合は `null`，使用技術を公開しない場合は `technologies` を空配列にします．

## 検証

```bash
docker compose run --rm portfolio npm run check
```

`check` はデータ検証，Prettier，ESLint，TypeScript，静的ビルドを実行します．

## GitHub連携

制作物のリポジトリURL，主要言語，更新日をGitHub APIから取得します．取得できない場合はJSONの値にフォールバックし，ビルドを継続します．API制限を避ける場合は `.env` に `GITHUB_TOKEN` を設定します．

## TODO

- 公開本番URL確定後の `NEXT_PUBLIC_SITE_URL` 設定
- OGP画像
- FitLogの実画面
- 公開可能な代表APIのパスとリクエスト例
- PHP，Laravel，Vue.js，MySQLを使用した具体的な経験の整理
