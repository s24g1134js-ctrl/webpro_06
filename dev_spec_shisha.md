# 開発者向け仕様書（シーシャブランド）

本書は，Webアプリケーション「シーシャブランド」について，プログラムを読む人・改良する人に向けて構造と処理をまとめたものである．
このシステムは，ほかの2つのシステム（[おすすめのポーカーハウス](dev_spec_poker.md) / [タバコ](dev_spec_tobacco.md)）と1つのプログラムで動作し，リソース名・ページ構造・ページ遷移を共通にしている．そのため，はじめに3つに共通する事項を述べ，その後にこのシステム固有の仕様を示す．

---

## 共通事項

### 概要

本システムは，筆者が好きなものについて，データの一覧表示・詳細表示・新規登録・編集・削除（CRUD）を行えるWebアプリケーションである．以下の3つのシステムで構成される．

システム | 扱うデータ | リソース名
-|-|-
シーシャブランド | シーシャ（水たばこ）のブランド | /shisha
おすすめのポーカーハウス | 千葉県内のアミューズメントポーカー店 | /poker
タバコ | 紙巻きタバコなどの銘柄 | /tobacco

3つのシステムは1つのプログラム（report.js）で動作し，トップページ（/public/index.html）から各システムの一覧へ移動できる．
3つのシステムは，授業（第10回）の京葉線データベースアプリ（keiyo2）と同じ形で作っており，リソース名・ページ構造・ページ遷移を統一している．異なるのはデータの項目だけである．
データはプログラム内の変数（配列）に記録するため，サーバを停止すると，追加・編集・削除した内容は失われ，初期データに戻る．

### ファイル構成

このシステムで使用するファイルを示す．ほかの2つのシステムでは，ファイル名の shisha の部分がそれぞれのリソース名に変わる．

ファイル | 役割
-|-
report.js | プログラム本体（3システム分の処理をすべて記述）．先頭に "use strict"; を記述する
public/index.html | トップページ（3システムへのリンク）
public/shisha_new.html | 新規登録画面（入力フォーム）
views/shisha.ejs | 一覧表示のテンプレート
views/shisha_detail.ejs | 詳細表示のテンプレート
views/shisha_edit.ejs | 編集画面のテンプレート

新規登録画面は，表示する内容が常に同じであるため，静的なHTMLファイルとした．
編集画面は，現在のデータを入力欄にあらかじめ表示する必要があるため，EJSテンプレートとした．

### リソース名とHTTPメソッド

ほかの2つのシステムでは，/shisha の部分がそれぞれのリソース名に変わるだけで，形は同じである．

機能 | メソッド | リソース名 | 表示・処理
-|-|-|-
一覧表示 | GET | /shisha | 表示
新規登録 | GET | /shisha/create | 表示（新規登録画面へ）
新規登録 | POST | /shisha | 処理
詳細表示 | GET | /shisha/:number | 表示
編集 | GET | /shisha/edit/:number | 表示
更新 | POST | /shisha/update/:number | 処理
削除 | GET | /shisha/delete/:number | 処理

/shisha/create は /shisha/:number より前に記述する．逆にすると create が :number として扱われ，詳細表示の処理が実行されてしまうためである．

REST APIでは，更新に PUT，削除に DELETE を使うのが本来の形である．しかし，HTMLのフォームから送れるのは GET と POST だけであるため，授業（第10回）の例と同じく，更新は POST，削除は GET とし，リソース名に update・delete を付けて区別した．

### ページ遷移（3システム共通）

四角は画面または処理とそのリソース名，矢印は利用者の操作などによる移動を表す．
削除は，詳細表示の画面に置いた削除リンクから実行する．
なお，「一覧に戻る」「トップへ戻る」のリンクによる移動は，図が見づらくなるため省略している．

```mermaid
stateDiagram-v2
    top : トップページ<br>/public/index.html
    list : 一覧表示<br>/shisha
    detail : 詳細表示<br>/shisha/番号
    new : 新規登録画面<br>/shisha/create
    create : 新規登録処理<br>post /shisha
    edit : 編集画面<br>/shisha/edit/番号
    update : 更新処理<br>post /shisha/update/番号
    delete : 削除処理<br>/shisha/delete/番号
    [*] --> top
    top --> list: システム名をクリック
    list --> detail: 名前をクリック
    list --> new: 追加リンク
    new --> create: 登録ボタン
    create --> list: 一覧を表示
    detail --> edit: 編集リンク
    edit --> update: 登録ボタン
    update --> list: リダイレクト
    detail --> delete: 削除リンク
    delete --> list: リダイレクト
```

### :number と id の扱い（3システム共通）

- URLの :number は，配列の何番目のデータかを表す番号（0から始まる）である
- 各データが持つ id は，画面に表示するための通し番号（1から始まる）である
- 新しく登録するデータの id は，授業の例と同じく「配列の長さ＋1」とする
- 編集・更新・削除の対象は，id ではなく :number で指定する．削除を行うと id と配列の位置がずれることがあり，id から位置を計算すると別のデータを書き換えるおそれがあるためである
- 削除で使う splice( 番号, 1 ) は，配列の指定した位置から1件を取り除く命令である．後ろのデータは1つずつ前に詰まる

### 授業で扱っていない技術

ラジオボタンの checked 属性を使用している．

- 概要：ラジオボタンに checked を付けると，ページを開いたときに，その項目が選択された状態で表示される
- 使用箇所：views/shisha_edit.ejs（編集画面の「煙の量」）．EJSの中で if を使い，現在の値と一致する項目にだけ checked を付ける
- 採用理由：テキストの入力欄は value で現在の値を表示できるが，ラジオボタンは value では選択状態にならない．checked を付けないと，ほかの項目だけを直したい場合にも毎回選び直す必要があるため

### 数値の扱い

フォームから送られた値は，req.body ですべて文字列として受け取る．数値として扱う項目は，保存する前に Number() で数値に変換する．

---

## シーシャブランド（/shisha）の仕様

### データ構造

1件のデータは，1つのシーシャブランドを表す．

項目名 | 型 | 内容 | 入力欄 | 一覧 | 必須
-|-|-|-|-|-
id | 数値 | 表示用の通し番号（プログラムで決定） | なし | ○ | -
brand | 文字列 | ブランド名 | テキスト | ○（詳細へのリンク） | ○
country | 文字列 | ブランドの国 | テキスト | ○ | ○
flavor | 文字列 | 代表的なフレーバー | テキスト | | ○
smoke | 文字列 | 煙の量（多い／普通／少ない のいずれか） | ラジオボタン | | ○

煙の量は，表記がばらつかないよう，ラジオボタンで3つの中から選ばせる．

### 初期データ

id | brand | country | flavor | smoke
-|-|-|-|-
1 | Al Fakher | UAE | ダブルアップル | 多い
2 | Al Waha | ヨルダン | マンゴーレモネード | 普通
3 | Afzal | インド | パンラス | 普通
4 | DOZAJ | トルコ | サブゼロ | 少ない

### リソースごとの処理

リソース | 受け取る値 | 処理 | 返し方
-|-|-|-
GET /shisha | なし | なし | res.render('shisha') に配列全体を渡す
GET /shisha/create | なし | なし | res.redirect('/public/shisha_new.html')
POST /shisha | req.body の brand・country・flavor・smoke | id を配列の長さ＋1とし，push で配列に追加 | res.render('shisha') に配列全体を渡す
GET /shisha/:number | req.params.number | 配列から1件を取り出す | res.render('shisha_detail') にデータと番号を渡す
GET /shisha/edit/:number | req.params.number | 配列から1件を取り出す | res.render('shisha_edit') にデータと番号を渡す
POST /shisha/update/:number | req.params.number，req.body の各項目 | 指定したデータの各項目を上書きする | res.redirect('/shisha')
GET /shisha/delete/:number | req.params.number | splice で配列から1件を削除 | res.redirect('/shisha')

### 動作確認

一覧・詳細・新規登録・編集・削除を実際に操作し，正しく動作することを確認した．各画面の画像は[利用者向け仕様書](user_spec.md)に示す．
