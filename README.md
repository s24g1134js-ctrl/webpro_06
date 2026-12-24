# Webプログラミング 期末レポート

24G1134 柳本涼太

ソースコード：https://github.com/s24g1134js-ctrl/webpro_06

## 開発したシステム

シーシャ・ポーカー・タバコを題材として，データの一覧表示・詳細表示・新規登録・編集・削除ができるWebアプリケーションを，3つ開発した．

システム | リソース名
-|-
シーシャブランド | /shisha
おすすめのポーカーハウス | /poker
タバコ | /tobacco

プログラム本体は [report.js](report.js)，テンプレートは [views](views)，HTMLファイルは [public](public) にある．
上記の3システムに関係するファイルは，開発者向け仕様書の「ファイル構成」に示す．app.js〜app8.js などは授業中に使用したファイルであり，レポートのシステムには含まれない．

## 仕様書

- 利用者向け（シーシャブランド）：[user_spec.md](user_spec.md)
- 管理者向け：[adm_spec.md](adm_spec.md)
- 開発者向け：
  - [dev_spec_shisha.md](dev_spec_shisha.md)（シーシャブランド）
  - [dev_spec_poker.md](dev_spec_poker.md)（おすすめのポーカーハウス）
  - [dev_spec_tobacco.md](dev_spec_tobacco.md)（タバコ）

## 動かし方

```bash
npm install
node report.js
```

ブラウザで http://localhost:8080/public/index.html を開く．詳しい手順は，[管理者向け仕様書](adm_spec.md)に示す．

## 授業で扱っていない技術

シーシャブランドとタバコの編集画面で，ラジオボタンの checked 属性を使用している．概要と採用理由は，それぞれの開発者向け仕様書に示す．
