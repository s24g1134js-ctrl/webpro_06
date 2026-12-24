# Webプログラミング 期末レポート

24G1134 柳本涼太

## 開発したシステム

好きなものについて，一覧表示・詳細表示・新規登録・編集・削除ができるWebアプリケーションを3つ開発した．

システム | リソース名
-|-
シーシャブランド | /shisha
おすすめのポーカーハウス | /poker
タバコ | /tobacco

プログラム本体は [report.js](report.js)，テンプレートは [views](views)，HTMLファイルは [public](public) にある．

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

ブラウザで http://localhost:8080/public/index.html を開く．詳しくは管理者向け仕様書を参照．

## 授業で扱っていない技術

使用していない．
