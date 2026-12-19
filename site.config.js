// サイト全体のSEO設定。ビルド時に seo-plugin.js が読み込みます。

// 公開URL（末尾スラッシュなし）。canonical / og:url / sitemap.xml に使われます。
// 環境変数 SITE_URL でも上書きできます（例: SITE_URL=https://... npm run build）。
export const SITE_URL = 'https://forum.moai-lab.jp';

export const SITE_NAME = 'MOAI Forum';

export const SITE_DESCRIPTION =
  'MOAI Forum（モアイフォーラム）は、数理最適化と機械学習・AIの融合をテーマとするスケジューリング学会の研究部会です。大学・企業の研究者や実務家による講演会を定期開催し、過去の講演動画・資料も公開しています。';

// 次回イベント。Google検索の「イベント」リッチリザルト用の構造化データになります。
// index.html の「Next Event」を更新したら、ここも合わせて更新してください。
// 終了後は null にすると出力されなくなります。
export const nextEvent = null;
