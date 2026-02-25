# OAuth2 ログインサンプル 動作確認ガイド

実装が完了しました。以下のステップで動作確認を行ってください。

---

## ステップ 1: セキュリティ環境変数の準備

プロジェクトルートに `.env.local` ファイルを作成し、以下の内容を記述します。
（`AUTH_KEYCLOAK_SECRET` は Keycloak 管理画面で取得後に更新してください）

```env
AUTH_SECRET=p3q8s9t0u1v2w3x4y5z6a7b8c9d0e1f2
AUTH_KEYCLOAK_ID=nextjs-app
AUTH_KEYCLOAK_SECRET=取得したシークレット
AUTH_KEYCLOAK_ISSUER=http://localhost:8080/realms/myrealm
```

## ステップ 2: Docker コンテナの起動

ターミナルで以下のコマンドを実行します。

```bash
docker compose up -d
```

## ステップ 3: Keycloak の設定

1. **管理画面へアクセス**: `http://localhost:8080` (admin/admin)
2. **Realm の作成**: `myrealm`
3. **Client の作成**:
   - ID: `nextjs-app`
   - Client authentication: `On`
   - Valid redirect URIs: `http://localhost:3000/api/auth/callback/keycloak`
4. **Client Secret の取得**: `Credentials` タブからコピーし、`.env.local` に貼り付けます。
5. **User の作成**: `testuser` を作成し、パスワードを設定します。

## ステップ 4: Next.js アプリの起動

```bash
npm run dev
```

## ステップ 5: ブラウザでの確認

1. `http://localhost:3000` にアクセスします。
2. 「Sign In」ボタンをクリックします。
3. Keycloak のログイン画面が表示されたら、作成したユーザーでログインします。
4. ログイン後、ページにユーザー名が表示され、「Sign Out」ボタンが表示されれば成功です！

---

## 補足
もしログインに失敗する場合は、以下の点を確認してください：
- Docker コンテナが正常に起動しているか (`docker compose ps`)
- Issuer の URL が正しいか
- Redirect URI が Keycloak の設定と一致しているか
