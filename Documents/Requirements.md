# OAuth2 ログインサンプル実装 要件定義書

本項目では、Next.js v16 を使用し、ローカル環境で完結する OAuth2 認証機能のサンプルを作成します。

## 1. 目的
- Next.js v16 における OAuth2 認証の実装方法を理解する。
- Docker を使用して、外部サービス（Google, GitHub等）に依存しないローカル完結型の認証基盤（Keycloak）を構築する。
- セッション管理およびルート保護の基本パターンを確立する。

## 2. システム構成
- **Frontend**: Next.js v16 (App Router / TypeScript)
- **Authentication**: Auth.js (v5)
- **Auth Provider**: Keycloak (Docker コンテナ)
- **Database**: PostgreSQL (Keycloak のデータ永続化用)
- **Orchestration**: Docker Compose

## 3. 機能要件
### 3.1 認証機能
- Keycloak を使用した OAuth2 Authorization Code Flow によるログイン。
- ログアウト機能。
- ユーザー情報の表示（名前、メールアドレス、アバター等）。

### 3.2 認可・アクセス制御
- **パブリックルート**: 未認証ユーザーでもアクセス可能なページ（トップページ）。
- **保護されたルート**: 認証済みユーザーのみがアクセス可能なページ（マイページ、ダッシュボード等）。
- ミドルウェアによる自動リダイレクト。

## 4. 非機能要件
- **ローカル完結**: インターネット接続が不安定な環境でも動作するよう、ローカルの Keycloak を使用する。
- **再現性**: Docker Compose により、誰でも同じ環境を簡単に構築できること。
- **拡張性**: 将来的に別の OAuth2 プロバイダーに切り替えやすい構成にすること。

## 5. 動作確認ステップ
1. Docker Compose によるコンテナ起動。
2. Keycloak の初期設定（レルム、クライアント、ユーザーの作成）。
3. Next.js の `auth.ts` 設定。
4. アプリケーション上でのログイン動作確認。
