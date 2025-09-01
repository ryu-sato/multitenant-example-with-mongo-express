# プロジェクト概要

このプロジェクトは、ExpressとMongoDBを利用したマルチテナント（サブドメインごとにテナントを判別）構成のサンプルアプリケーションです。TypeScriptで実装されています。開発環境はVS Code Dev Containers（devcontainer）を利用し、MongoDBはdocker-composeで起動します。

## 技術スタック
- TypeScript
- Node.js / Express
- MongoDB（docker-compose）
- VS Code Dev Containers

## コード構成
- `src/index.ts`: Expressアプリ本体
- `src/sub-domain.ts`: サブドメイン判定ロジック

## 開発環境
- `.devcontainer/` 配下にDockerfile, docker-compose.yml あり
- MongoDBサービスはdocker-composeで起動

## 備考
- `package.json`にはTypeScript依存のみ。テスト・Lint・Format・起動コマンドは未記載
- コーディング規約や設計指針の明文化は現状なし
