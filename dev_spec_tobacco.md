# 開発者向け仕様書（タバコ）

本書は，Webアプリケーション「タバコ」について，プログラムを読む人・改良する人に向けて構造と処理をまとめたものである．
このシステムは，ほかの2つのシステム（[シーシャブランド](dev_spec_shisha.md) / [おすすめのポーカーハウス](dev_spec_poker.md)）と1つのプログラムで動作し，リソース名・ページ構造・ページ遷移を共通にしている．そのため，はじめに3つに共通する事項を述べ，その後にこのシステム固有の仕様を示す．

---

## 共通事項

### 概要

本システムは，シーシャ・ポーカー・タバコを題材として，データの一覧表示・詳細表示・新規登録・編集・削除（CRUD）を行うWebアプリケーションである．以下の3つのシステムで構成される．

システム | 扱うデータ | リソース名
-|-|-
シーシャブランド | シーシャ（水たばこ）のブランド | /shisha
おすすめのポーカーハウス | 千葉県内のアミューズメントポーカー店 | /poker
タバコ | 紙巻きタバコなどの銘柄 | /tobacco

3つのシステムは1つのプログラム（report.js）で動作し，トップページ（/public/index.html）から各システムの一覧へ移動できる．
3つのシステムは，授業（第10回）の京葉線データベースアプリ（keiyo2）と同じ形で作っており，リソース名・ページ構造・ページ遷移を統一している．異なるのはデータの項目だけである．
データはプログラム内の変数（配列）に記録するため，サーバを停止すると，追加・編集・削除した内容は失われ，初期データに戻る．

### ファイル構成

このシステムで使用するファイルを示す．ほかの2つのシステムでは，ファイル名の tobacco の部分がそれぞれのリソース名に変わる．

ファイル | 役割
-|-
report.js | プログラム本体（3システム分の処理をすべて記述）．先頭に "use strict"; を記述する．
public/index.html | トップページ（3システムへのリンク）
public/tobacco_new.html | 新規登録画面（入力フォーム）
views/tobacco.ejs | 一覧表示のテンプレート
views/tobacco_detail.ejs | 詳細表示のテンプレート
views/tobacco_edit.ejs | 編集画面のテンプレート

新規登録画面は，表示する内容が常に同じであるため，静的なHTMLファイルとした．
編集画面は，現在のデータを入力欄にあらかじめ表示する必要があるため，EJSテンプレートとした．

### リソース名とHTTPメソッド

ほかの2つのシステムでは，/tobacco の部分がそれぞれのリソース名に変わるだけで，形は同じである．

機能 | メソッド | リソース名 | 表示・処理
-|-|-|-
一覧表示 | GET | /tobacco | 表示
新規登録 | GET | /tobacco/create | 表示（新規登録画面へ）
新規登録 | POST | /tobacco | 処理
詳細表示 | GET | /tobacco/:number | 表示
編集 | GET | /tobacco/edit/:number | 表示
更新 | POST | /tobacco/update/:number | 処理
削除 | GET | /tobacco/delete/:number | 処理

/tobacco/create は /tobacco/:number より前に記述する．逆にすると create が :number として扱われ，詳細表示の処理が実行されてしまうためである．

REST APIでは，更新に PUT，削除に DELETE を使うのが本来の形である．しかし，HTMLのフォームから送れるのは GET と POST だけであるため，授業（第10回）の例と同じく，更新は POST，削除は GET とし，リソース名に update・delete を付けて区別した．

### ページ遷移（3システム共通）

四角は画面または処理とそのリソース名，矢印は利用者の操作などによる移動を表す．
削除は，詳細表示の画面に置いた削除リンクから実行する．
なお，「一覧に戻る」「トップへ戻る」のリンクによる移動は，図が見づらくなるため省略している．

```mermaid
stateDiagram-v2
    top : トップページ<br>/public/index.html
    list : 一覧表示<br>/tobacco
    detail : 詳細表示<br>/tobacco/番号
    new : 新規登録画面<br>/tobacco/create
    create : 新規登録処理<br>post /tobacco
    edit : 編集画面<br>/tobacco/edit/番号
    update : 更新処理<br>post /tobacco/update/番号
    delete : 削除処理<br>/tobacco/delete/番号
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

- URLの :number は，配列の何番目のデータかを表す番号（0から始まる）である．
- 各データが持つ id は，画面に表示するための通し番号（1から始まる）である．
- 新しく登録するデータの id は，授業の例と同じく「配列の長さ＋1」とする．
- 編集・更新・削除の対象は，id ではなく :number で指定する．削除を行うと id と配列の位置がずれることがあり，id から位置を計算すると別のデータを書き換えるおそれがあるためである．
- 削除で使う splice( 番号, 1 ) は，配列の指定した位置から1件を取り除く命令である．後ろのデータは1つずつ前に詰まる．

### 授業で扱っていない技術

ラジオボタンの checked 属性を使用している．

- 概要：ラジオボタンに checked を付けると，ページを開いたときに，その項目が選択された状態で表示される．
- 使用箇所：views/tobacco_edit.ejs（編集画面の「種類」）．EJSの中で if を使い，現在の値と一致する項目にだけ checked を付ける．
- 採用理由：テキストの入力欄は value で現在の値を表示できるが，ラジオボタンは value では選択状態にならない．checked を付けないと，ほかの項目だけを直したい場合にも毎回選び直す必要があるためである．

### 数値の扱い

フォームから送られた値は，req.body ですべて文字列として受け取る．数値として扱う項目は，保存する前に Number() で数値に変換する．

---

## タバコ（/tobacco）の仕様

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

### ページ構造

各画面に表示する内容と，画面に置くリンク・ボタンを以下に示す．

画面 | 表示する内容 | リンク・ボタン
-|-|-
一覧表示 | ID・銘柄名・メーカー・価格（1件を1行とした表） | 銘柄名（詳細表示へ），追加，トップへ戻る
詳細表示 | ID・銘柄名・メーカー・種類・タール・価格（1項目を1行とした表） | 編集，削除，一覧に戻る
新規登録画面 | 銘柄名・メーカー・種類・タール・価格の入力欄 | 登録，一覧に戻る
編集画面 | ID（変更不可），銘柄名・メーカー・種類・タール・価格の入力欄（現在の値を表示） | 登録，一覧に戻る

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
GET /tobacco | なし | なし | res.render('tobacco') に配列全体を渡す．
GET /tobacco/create | なし | なし | res.redirect('/public/tobacco_new.html')
POST /tobacco | req.body の name・maker・type・tar・price | tar と price を Number() で変換し，id を配列の長さ＋1とし，push で配列に追加する． | res.render('tobacco') に配列全体を渡す．
GET /tobacco/:number | req.params.number | 配列から1件を取り出す． | res.render('tobacco_detail') にデータと番号を渡す．
GET /tobacco/edit/:number | req.params.number | 配列から1件を取り出す． | res.render('tobacco_edit') にデータと番号を渡す．
POST /tobacco/update/:number | req.params.number，req.body の各項目 | tar と price を Number() で変換し，指定したデータの各項目を上書きする． | res.redirect('/tobacco')
GET /tobacco/delete/:number | req.params.number | splice で配列から1件を削除する． | res.redirect('/tobacco')

### 動作確認

「サンプル銘柄」という例のデータを使って，新規登録・編集・削除を実際に操作し，正しく動作することを確認した．

#### 一覧

![一覧](images/tobacco_list.png)

#### 新規登録画面に入力したところ

![新規登録画面に入力したところ](images/tobacco_new.png)

#### 登録後の一覧

![登録後の一覧](images/tobacco_new_done.png)

#### 登録したデータの詳細

![登録したデータの詳細](images/tobacco_detail.png)

#### 編集画面で価格を書き換えたところ

![編集画面で価格を書き換えたところ](images/tobacco_edit.png)

#### 編集後の詳細

![編集後の詳細](images/tobacco_edit_done.png)

#### 削除後の一覧

![削除後の一覧](images/tobacco_delete_done.png)
