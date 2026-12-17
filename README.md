# カフェ Circle お会計プログラム（CircleCI 練習用）

- `src/` … お会計プログラム本体（小計・消費税・クーポン・ポイント・営業時間・売上レポート）
- `tests/` … 自動の検算（テスト）。Jest で実行し、結果を `reports/junit.xml` に書き出す
- `site/` … 動作確認用の画面。`site/index.html` をブラウザで開くと注文画面が見える
- `.circleci/config.yml` … CircleCI への指示書
- `configs/` … チュートリアルの各ステップで貼り替える config の見本
# test
