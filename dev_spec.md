# 開発者向け仕様書

本書は，シーシャブランド・おすすめのポーカーハウス・タバコの3つのWebアプリケーションについて，プログラムを読む人・改良する人に向けて構造と処理をまとめたものである．
はじめに3つに共通する事項を述べ，その後にシステムごとの仕様を示す．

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

以下では「テーマ名」の部分に shisha・poker・tobacco が入る．

ファイル | 役割
-|-
report.js | プログラム本体（3システム分の処理をすべて記述）．先頭に "use strict"; を記述する
public/index.html | トップページ（3システムへのリンク）
public/テーマ名_new.html | 新規登録画面（入力フォーム）
views/テーマ名.ejs | 一覧表示のテンプレート
views/テーマ名_detail.ejs | 詳細表示のテンプレート
views/テーマ名_edit.ejs | 編集画面のテンプレート

新規登録画面は，表示する内容が常に同じであるため，静的なHTMLファイルとした．
編集画面は，現在のデータを入力欄にあらかじめ表示する必要があるため，EJSテンプレートとした．

### リソース名とHTTPメソッド（3システム共通）

機能 | メソッド | リソース名 | 表示・処理
-|-|-|-
一覧表示 | GET | /テーマ名 | 表示
新規登録 | GET | /テーマ名/create | 表示（新規登録画面へ）
新規登録 | POST | /テーマ名 | 処理
詳細表示 | GET | /テーマ名/:number | 表示
編集 | GET | /テーマ名/edit/:number | 表示
更新 | POST | /テーマ名/update/:number | 処理
削除 | GET | /テーマ名/delete/:number | 処理

/テーマ名/create は /テーマ名/:number より前に記述する．逆にすると create が :number として扱われ，詳細表示の処理が実行されてしまうためである．

### ページ遷移（3システム共通）

四角は画面または処理，矢印は利用者の操作による移動を表す．
削除は，詳細表示の画面に置いた削除リンクから実行する．

```mermaid
stateDiagram-v2
    [*] --> トップページ
    トップページ --> 一覧表示: システム名をクリック
    一覧表示 --> 詳細表示: 名前をクリック
    一覧表示 --> 新規登録画面: 追加リンク
    新規登録画面 --> 新規登録処理: 登録ボタン
    新規登録処理 --> 一覧表示
    詳細表示 --> 編集画面: 編集リンク
    編集画面 --> 更新処理: 登録ボタン
    更新処理 --> 一覧表示: リダイレクト
    詳細表示 --> 削除処理: 削除リンク
    削除処理 --> 一覧表示: リダイレクト
    詳細表示 --> 一覧表示: 一覧に戻るリンク
```

### :number と id の扱い（3システム共通）

- URLの :number は，配列の何番目のデータかを表す番号（0から始まる）である
- 各データが持つ id は，画面に表示するための通し番号（1から始まる）である
- 新しく登録するデータの id は，授業の例と同じく「配列の長さ＋1」とする

### 数値の扱い

フォームから送られた値は，req.body ですべて文字列として受け取る．数値として扱う項目は，保存する前に Number() で数値に変換する．

---

## 1. シーシャブランド（/shisha）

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

---

## 2. おすすめのポーカーハウス（/poker）

### データ構造

1件のデータは，1つの店舗を表す．対象は，金銭を賭けないアミューズメントポーカーの店舗である．

項目名 | 型 | 内容 | 入力欄 | 一覧 | 必須
-|-|-|-|-|-
id | 数値 | 表示用の通し番号（プログラムで決定） | なし | ○ | -
name | 文字列 | 店名 | テキスト | ○（詳細へのリンク） | ○
station | 文字列 | 最寄り駅 | テキスト | ○ | ○
hours | 文字列 | 営業時間（例：18:00〜翌5:00） | テキスト | | 
fee | 数値 | リングゲームの参加費（円）．100BB分のチップの料金 | 数値（type="number"） | ○ | ○

営業時間は「翌5:00」のように日をまたぐ書き方や，「不定休」などを書けるよう，テキストとした．また，決まった値を書けない店舗もありうるため，必須にはしていない．
参加費は数値として扱うため，保存前に Number() で変換する．

### 初期データ

id | name | station | hours | fee
-|-|-|-|-
1 | POM | 津田沼 | 平日16:00〜23:30／土日祝13:00〜23:30 | 6000
2 | BUYBULL（バイブル） | 津田沼 | 平日15:00〜24:00／土日祝14:00〜24:00 | 5000
3 | 4CARD（フォーカード） | 成田 | 月〜木20:00〜24:00／金土日19:00〜24:00 | 5000
4 | FLASH | 千葉 | 毎日10:00〜翌1:00 | 10000

### リソースごとの処理

リソース | 受け取る値 | 処理 | 返し方
-|-|-|-
GET /poker | なし | なし | res.render('poker') に配列全体を渡す
GET /poker/create | なし | なし | res.redirect('/public/poker_new.html')
POST /poker | req.body の name・station・hours・fee | fee を Number() で変換し，id を配列の長さ＋1とし，push で配列に追加 | res.render('poker') に配列全体を渡す
GET /poker/:number | req.params.number | 配列から1件を取り出す | res.render('poker_detail') にデータと番号を渡す
GET /poker/edit/:number | req.params.number | 配列から1件を取り出す | res.render('poker_edit') にデータと番号を渡す
POST /poker/update/:number | req.params.number，req.body の各項目 | fee を Number() で変換し，指定したデータの各項目を上書きする | res.redirect('/poker')
GET /poker/delete/:number | req.params.number | splice で配列から1件を削除 | res.redirect('/poker')

---

## 3. タバコ（/tobacco）

### データ構造

1件のデータは，1つの銘柄を表す．

項目名 | 型 | 内容 | 入力欄 | 一覧 | 必須
-|-|-|-|-|-
id | 数値 | 表示用の通し番号（プログラムで決定） | なし | ○ | -
name | 文字列 | 銘柄名 | テキスト | ○（詳細へのリンク） | ○
maker | 文字列 | メーカー | テキスト | ○ | ○
type | 文字列 | 種類（紙巻き／加熱式 のいずれか） | ラジオボタン | | ○
tar | 数値 | タール（mg） | 数値（type="number"） | | ○
price | 数値 | 価格（円） | 数値（type="number"） | ○ | ○

種類は表記がばらつかないよう，ラジオボタンで選ばせる．
タールと価格は数値として扱うため，保存前に Number() で変換する．

### 初期データ

id | name | maker | type | tar | price
-|-|-|-|-|-
1 | ラッキーストライク | ブリティッシュ・アメリカン・タバコ | 紙巻き | 11 | 620
2 | セブンスター | JT | 紙巻き | 14 | 600
3 | マールボロ | フィリップ モリス | 紙巻き | 12 | 600
4 | ピース | JT | 紙巻き | 21 | 600

### リソースごとの処理

リソース | 受け取る値 | 処理 | 返し方
-|-|-|-
GET /tobacco | なし | なし | res.render('tobacco') に配列全体を渡す
GET /tobacco/create | なし | なし | res.redirect('/public/tobacco_new.html')
POST /tobacco | req.body の name・maker・type・tar・price | tar と price を Number() で変換し，id を配列の長さ＋1とし，push で配列に追加 | res.render('tobacco') に配列全体を渡す
GET /tobacco/:number | req.params.number | 配列から1件を取り出す | res.render('tobacco_detail') にデータと番号を渡す
GET /tobacco/edit/:number | req.params.number | 配列から1件を取り出す | res.render('tobacco_edit') にデータと番号を渡す
POST /tobacco/update/:number | req.params.number，req.body の各項目 | tar と price を Number() で変換し，指定したデータの各項目を上書きする | res.redirect('/tobacco')
GET /tobacco/delete/:number | req.params.number | splice で配列から1件を削除 | res.redirect('/tobacco')

