# OAuth2 ログインサンプル セットアップガイド

このガイドでは、Docker と Keycloak を使用して、ローカル環境で Next.js v16 の OAuth2 認証を構築する手順を説明します。

---

## ステップ 1: プロジェクトの初期設定

まず、Auth.js (v5) と必要な依存関係をインストールします。

```bash
npm install next-auth@beta
```

## ステップ 2: Docker 環境の構築

プロジェクトのルートディレクトリに `docker-compose.yml` を作成し、Keycloak と PostgreSQL（Keycloakのデータ保存用）を定義します。

### `docker-compose.yml`

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_DB: keycloak
      POSTGRES_USER: keycloak
      POSTGRES_PASSWORD: password

  keycloak:
    image: quay.io/keycloak/keycloak:23.0.0
    command: start-dev --import-realm
    environment:
      KC_DB: postgres
      KC_DB_URL: jdbc:postgresql://postgres:5432/keycloak
      KC_DB_USERNAME: keycloak
      KC_DB_PASSWORD: password
      KC_HOSTNAME: localhost
      KC_HOSTNAME_PORT: 8080
      KC_HOSTNAME_STRICT: "false"
      KC_HOSTNAME_STRICT_HTTPS: "false"
      KC_HTTP_ENABLED: "true"
      KEYCLOAK_ADMIN: admin
      KEYCLOAK_ADMIN_PASSWORD: admin
    ports:
      - "8080:8080"
    depends_on:
      - postgres

volumes:
  postgres_data:
```

### 起動方法
以下のコマンドでコンテナを起動します。
```bash
docker compose up -d
```

---

## ステップ 3: Keycloak の設定

1. ブラウザで `http://localhost:8080` にアクセスし、`admin` / `admin` でログインします。
2. **Realm の作成**:
   - 左上のドロップダウンから 「Create Realm」を選択し、名前を `myrealm` にして作成します。
3. **Client の作成**:
   - `Clients` -> `Create client` を選択。
   - `Client ID`: `nextjs-app`
   - `Next` をクリックし、`Client authentication` を `On` にします。
   - `Authentication flow` で `Standard flow` がチェックされていることを確認。
   - `Save` をクリック。
4. **Client Settings**:
   - `Valid redirect URIs`: `http://localhost:3000/api/auth/callback/keycloak`
   - `Credentials` タブから `Client secret` をコピーします。
5. **User の作成**:
   - `Users` -> `Add user` を選択。
   - `Username`: `testuser`
   - `Credentials` タブからパスワードを設定（`Temporary` は `Off` に推奨）。

---

## ステップ 4: Next.js OAuth2 の実装

### 1. `.env.local` の設定
コピーした `Client secret` を設定します。

```env
AUTH_SECRET=any_random_string
AUTH_KEYCLOAK_ID=nextjs-app
AUTH_KEYCLOAK_SECRET=あなたのクライアントシークレット
AUTH_KEYCLOAK_ISSUER=http://localhost:8080/realms/myrealm
```

### 2. `src/auth.ts` の作成
```typescript
import NextAuth from "next-auth"
import Keycloak from "next-auth/providers/keycloak"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Keycloak({
      clientId: process.env.AUTH_KEYCLOAK_ID,
      clientSecret: process.env.AUTH_KEYCLOAK_SECRET,
      issuer: process.env.AUTH_KEYCLOAK_ISSUER,
    }),
  ],
})
```

### 3. `src/middleware.ts` の作成
```typescript
export { auth as middleware } from "@/auth"

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
```

---

## ステップ 5: 動作確認

1. `npm run dev` でアプリを起動します。
2. ページにログインボタン（`signIn()` を呼び出す）を配置し、クリックします。
3. Keycloak のログイン画面にリダイレクトされるので、作成した `testuser` でログインします。
4. アプリケーションに戻り、セッション情報が表示されていれば成功です！
