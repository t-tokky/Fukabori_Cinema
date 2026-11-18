# API設計書

### 考察投稿機能

映画に対して考察を投稿するメソッド  
`theories`にレコードを登録する

`/api/theories` : POST  

**Request**
```json
{
    title: "考察タイトル",
    username: "投稿者名",
    movieTitle: "映画タイトル",
    content: "考察本文",
    isSpoiler: true | false
}
```

**Response** : なし

---

### 作品指定なし考察一覧取得

トップ画面に表示する、最新投稿5~10件ほどを取得する  
ここではソートしない  
`theories`から作成日時(idでもいいかも、降順)で取得する  

`/api/theories` : GET  

**Request** : なし

**Response** : この形式の配列(リスト)
```json
{
    id: id,
    title: "考察タイトル",
    username: "投稿者名",
    movieTitle: "映画タイトル",
    content: "考察本文",
    favorite_count: "いいね数",
    isSpoiler: true | false,
    createdAt: "投稿日時"
}
```

---

### 考察全件取得

映画ごとの考察を一覧検索する  
`theories`からmovie_idをもとに取得する(作成日で降順)  

`/api/theories/{movie_id}` : GET  

**Request** : なし

**Response** : この形式の配列(リスト)
```json
{
    id: id,
    title: "考察タイトル",
    username: "投稿者名",
    movieTitle: "映画タイトル",
    content: "考察本文",
    favorite_count: "いいね数",
    isSpoiler: true | false,
    createdAt: "投稿日時"
}
```

---

### 考察一件取得

考察一覧からさらに考察一件分を取得する  
`theories`からidをもとに取得する  

`/api/theories/{id}` : GET  

**Request** : なし

**Response** 
```json
{
    id: id,
    title: "考察タイトル",
    username: "投稿者名",
    movieTitle: "映画タイトル",
    content: "考察本文",
    favorite_count: "いいね数",
    isSpoiler: true | false,
    createdAt: "投稿日時"
}
```

---

### 作品(映画タイトル)一覧機能

映画一覧を`movies`から取得する  
並びを昇順で固定して返す  

`/api/movies` : GET  

**Request** : なし  

**Response**
```json
{
    id: "映画のid",
    title: "映画タイトル",
}
```

---

### 考察に「いいねぇ」送信

考察一件に対して共感を示す値を増やす  
SQLのインクリメント命令によって安全に更新できる  
フロントでは連打されたときにまとめて送るような処理を追加する  

`/api/theories/{id}/favorite` : GET  

**Request** : なし

**Response** : なし

---

### コメント投稿

考察一件に対して、コメントを投稿できる  

`/api/theories/{id}/comments` : POST  

**Request**
```json
{
    theoryId: "考察id",
    username: "コメント投稿者名",
    content: "コメント本文"
}
```

**Response** : なし

---

### コメント取得

考察に紐づいたコメントを`comments`から昇順で取得する  

`/api/theories/{id}/comments` : GET  

**Request** : なし

**Response**
```json
{
    id: "コメントid",
    theoryId: "考察id",
    username: "コメント投稿者名",
    content: "コメント本文",
    createdAt: "投稿日時"
}
```

---

## テンプレート

**Request**
```json
{

}
```

**Response**
```json
{

}
```