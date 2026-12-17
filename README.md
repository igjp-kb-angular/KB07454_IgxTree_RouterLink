# igxTree ノードと routerLink を組み合わせてリンクを設定する

IgxTree のノードに、`routerLink` を組み合わせてリンクを設定するサンプルです。
ノードの中に `igxTreeNodeLink` ディレクティブを付けたリンク (`a` 要素) を置くと、ノードのクリック操作と連動するリンクとして表示されます。
このリンクに `routerLink` を指定して、ノードを選択すると、`router-outlet` に対応するコンポーネントを表示します。

詳しい解説は、KB 記事「[igxTree ノードと routerLink を組み合わせてリンクを設定する](https://kb.jp.infragistics.com/?p=7454)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-tree-node` の中に、`igxTreeNodeLink` と `[routerLink]` を付けた `a` 要素を置いています。右側に `router-outlet` を配置しています。
- [src/app/data.ts](src/app/data.ts): ツリーのデータです。`Url` プロパティに、リンク先のルートのパスを指定しています。
- [src/app/app.routes.ts](src/app/app.routes.ts): `home` の子ルートとして、`page1` と `page2` のコンポーネントを登録しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
