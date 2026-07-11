import type { Metadata } from "next";
import "./globals.css";

const title = "本間 三暉 | バックエンド・インフラエンジニア";
const description =
  "Webアプリケーションの設計・開発から，自宅・オンプレミスサーバーの構築・運用まで経験する本間三暉のポートフォリオです．";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:4321"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "ja_JP", title, description, url: "/" },
  twitter: { card: "summary", title, description }
  // TODO: 公開URLとOGP画像の確定後にimagesを追加する。
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
