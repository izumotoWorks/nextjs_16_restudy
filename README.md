# Next.js v16 OAuth2 Login Sample (Local Keycloak)

このプロジェクトは、Next.js v16 と Auth.js (v5) を使用し、Docker 上で動作する Keycloak を認証プロバイダーとして利用した OAuth2 ログインのサンプル実装です。

## 1. 概要
外部サービス（Google, GitHub等）に依存せず、ローカル環境のみで完結する認証基盤を構築し、Next.js におけるセッション管理とルート保護の実装パターンを提供します。

### 主な機能
- **認証**: Keycloak を利用した OAuth2 Authorization Code Flow
- **認可**: ミドルウェアによるパブリック・保護ルートの切り分け
- **ユーザー情報**: セッション経由でのプロフィール取得と表示

## 2. 開発環境・スタック
- **Frontend**: Next.js v16 (App Router / TypeScript)
- **Authentication**: Auth.js (v5 / next-auth@beta)
- **Auth Provider**: Keycloak 23.0.0 (Docker)
- **Database**: PostgreSQL 15 (Keycloak 永続化用)
- **Package Manager**: pnpm

## 3. 前提条件
- Docker および Docker Compose がインストールされていること
- Node.js 環境が整っていること

## 4. クイックスタート

### ステップ 1: リポジトリのクローン
```bash
git clone -b auth/oauth2 https://github.com/izumotoWorks/nextjs_16_restudy.git
cd nextjs_16_restudy
```

### ステップ 2: 依存関係のインストール
```bash
pnpm install
```

### ステップ 3: 認証サーバーの起動 (Docker)
```bash
docker compose up -d
```
起動後、`http://localhost:8080` で Keycloak が立ち上がります。

### ステップ 4: Keycloak の設定
1. **管理画面ログイン**: [http://localhost:8080](http://localhost:8080) にアクセス (User: `admin` / Pass: `admin`)
2. **Realm の作成**: `Create Realm` から名前を `myrealm` にして作成。
3. **Client の作成**:
   - `Clients` -> `Create client`
   - Client ID: `nextjs-app`
   - Client authentication: `On`
   - Valid redirect URIs: `http://localhost:3000/api/auth/callback/keycloak`
   - 保存後、`Credentials` タブから `Client secret` をコピー。
4. **User の作成**:
   - `Users` -> `Add user`
   - Username: `testuser`
   - `Credentials` タブからパスワードを設定 (`Temporary` を `Off` に設定推奨)。

### ステップ 5: 環境変数の設定
`.env.local` ファイルを作成し、以下を設定します。

```env
AUTH_SECRET=適当な長い文字列（例: openssl rand -base64 32）
AUTH_KEYCLOAK_ID=nextjs-app
AUTH_KEYCLOAK_SECRET=コピーしたシークレット
AUTH_KEYCLOAK_ISSUER=http://localhost:8080/realms/myrealm
```

### ステップ 6: 実行
```bash
pnpm run dev
```
[http://localhost:3000](http://localhost:3000) にアクセスし、「Sign In」からログインできるか確認してください。

## 5. 動作確認とトラブルシューティング

### 正常な動作
- ログイン前: 「OAuth2 Login Sample」と表示。
- ログイン後: 「Welcome back, [ユーザー名]!」と表示。

### ログインに失敗する場合
- **Docker 状態確認**: `docker compose ps` でコンテナが稼働しているか確認。
- **URL の不一致**: Keycloak の `Valid redirect URIs` と実際の URL が完全に一致しているか確認。
- **シークレット**: `.env.local` の `AUTH_KEYCLOAK_SECRET` が正しいか再度コピー。
- **Issuer**: `AUTH_KEYCLOAK_ISSUER` の Realm 名（`myrealm`）が正しいか。

## 6. 非機能要件
- **ローカル完結**: 外部 API やインターネット接続に依存せず検証可能。
- **再現性**: Docker Compose により環境構築が自動化。
- **拡張性**: 他の OAuth2 プロバイダーへの差し替えが容易な構成。
