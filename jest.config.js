// Jest（テストを実行する道具）の設定
module.exports = {
  testMatch: ['**/tests/**/*.test.js'],
  reporters: [
    'default', // 画面（ログ）に結果を表示する
    // CircleCI が読める形式（JUnit XML）でも結果を書き出す
    ['jest-junit', { outputDirectory: './reports', outputName: 'junit.xml', addFileAttribute: 'false' }],
  ],
};
