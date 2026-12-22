"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// =====================================================
// 1. シーシャブランド（/shisha）
// =====================================================
let shisha = [
  { id:1, brand:"Al Fakher", country:"UAE", flavor:"ダブルアップル", smoke:"多い" },
  { id:2, brand:"Al Waha", country:"ヨルダン", flavor:"マンゴーレモネード", smoke:"普通" },
  { id:3, brand:"Afzal", country:"インド", flavor:"パンラス", smoke:"普通" },
  { id:4, brand:"DOZAJ", country:"トルコ", flavor:"サブゼロ", smoke:"少ない" },
];

// 一覧
app.get("/shisha", (req, res) => {
  res.render('shisha', {data: shisha} );
});

// 新規登録画面
app.get("/shisha/create", (req, res) => {
  res.redirect('/public/shisha_new.html');
});

// 詳細
app.get("/shisha/:number", (req, res) => {
  const number = req.params.number;
  const detail = shisha[ number ];
  res.render('shisha_detail', {id: number, data: detail} );
});

// 削除
app.get("/shisha/delete/:number", (req, res) => {
  shisha.splice( req.params.number, 1 );
  res.redirect('/shisha' );
});

// 新規登録
app.post("/shisha", (req, res) => {
  const id = shisha.length + 1;
  const brand = req.body.brand;
  const country = req.body.country;
  const flavor = req.body.flavor;
  const smoke = req.body.smoke;
  shisha.push( { id: id, brand: brand, country: country, flavor: flavor, smoke: smoke } );
  console.log( shisha );
  res.render('shisha', {data: shisha} );
});

// 編集画面
app.get("/shisha/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = shisha[ number ];
  res.render('shisha_edit', {id: number, data: detail} );
});

// 更新
app.post("/shisha/update/:number", (req, res) => {
  shisha[req.params.number].brand = req.body.brand;
  shisha[req.params.number].country = req.body.country;
  shisha[req.params.number].flavor = req.body.flavor;
  shisha[req.params.number].smoke = req.body.smoke;
  console.log( shisha );
  res.redirect('/shisha' );
});

// =====================================================
// 2. おすすめのポーカーハウス（/poker）
// =====================================================
let poker = [
  { id:1, name:"POM", station:"津田沼", hours:"平日16:00〜23:30／土日祝13:00〜23:30", fee:6000 },
  { id:2, name:"BUYBULL（バイブル）", station:"津田沼", hours:"平日15:00〜24:00／土日祝14:00〜24:00", fee:5000 },
  { id:3, name:"4CARD（フォーカード）", station:"成田", hours:"月〜木20:00〜24:00／金土日19:00〜24:00", fee:5000 },
  { id:4, name:"FLASH", station:"千葉", hours:"毎日10:00〜翌1:00", fee:10000 },
];

// 一覧
app.get("/poker", (req, res) => {
  res.render('poker', {data: poker} );
});

// 新規登録画面
app.get("/poker/create", (req, res) => {
  res.redirect('/public/poker_new.html');
});

// 詳細
app.get("/poker/:number", (req, res) => {
  const number = req.params.number;
  const detail = poker[ number ];
  res.render('poker_detail', {id: number, data: detail} );
});

// 削除
app.get("/poker/delete/:number", (req, res) => {
  poker.splice( req.params.number, 1 );
  res.redirect('/poker' );
});

// 新規登録
app.post("/poker", (req, res) => {
  const id = poker.length + 1;
  const name = req.body.name;
  const station = req.body.station;
  const hours = req.body.hours;
  const fee = Number( req.body.fee );
  poker.push( { id: id, name: name, station: station, hours: hours, fee: fee } );
  console.log( poker );
  res.render('poker', {data: poker} );
});

// 編集画面
app.get("/poker/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = poker[ number ];
  res.render('poker_edit', {id: number, data: detail} );
});

// 更新
app.post("/poker/update/:number", (req, res) => {
  poker[req.params.number].name = req.body.name;
  poker[req.params.number].station = req.body.station;
  poker[req.params.number].hours = req.body.hours;
  poker[req.params.number].fee = Number( req.body.fee );
  console.log( poker );
  res.redirect('/poker' );
});

// =====================================================
// 3. タバコ（/tobacco）
// =====================================================
let tobacco = [
  { id:1, name:"ラッキーストライク", maker:"ブリティッシュ・アメリカン・タバコ", type:"紙巻き", tar:11, price:620 },
  { id:2, name:"セブンスター", maker:"JT", type:"紙巻き", tar:14, price:600 },
  { id:3, name:"マールボロ", maker:"フィリップ モリス", type:"紙巻き", tar:12, price:600 },
  { id:4, name:"ピース", maker:"JT", type:"紙巻き", tar:21, price:600 },
];

// 一覧
app.get("/tobacco", (req, res) => {
  res.render('tobacco', {data: tobacco} );
});

// 新規登録画面
app.get("/tobacco/create", (req, res) => {
  res.redirect('/public/tobacco_new.html');
});

// 詳細
app.get("/tobacco/:number", (req, res) => {
  const number = req.params.number;
  const detail = tobacco[ number ];
  res.render('tobacco_detail', {id: number, data: detail} );
});

// 削除
app.get("/tobacco/delete/:number", (req, res) => {
  tobacco.splice( req.params.number, 1 );
  res.redirect('/tobacco' );
});

// 新規登録
app.post("/tobacco", (req, res) => {
  const id = tobacco.length + 1;
  const name = req.body.name;
  const maker = req.body.maker;
  const type = req.body.type;
  const tar = Number( req.body.tar );
  const price = Number( req.body.price );
  tobacco.push( { id: id, name: name, maker: maker, type: type, tar: tar, price: price } );
  console.log( tobacco );
  res.render('tobacco', {data: tobacco} );
});

// 編集画面
app.get("/tobacco/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = tobacco[ number ];
  res.render('tobacco_edit', {id: number, data: detail} );
});

// 更新
app.post("/tobacco/update/:number", (req, res) => {
  tobacco[req.params.number].name = req.body.name;
  tobacco[req.params.number].maker = req.body.maker;
  tobacco[req.params.number].type = req.body.type;
  tobacco[req.params.number].tar = Number( req.body.tar );
  tobacco[req.params.number].price = Number( req.body.price );
  console.log( tobacco );
  res.redirect('/tobacco' );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
