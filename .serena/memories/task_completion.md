# タスク完了時の推奨アクション

- 依存追加時は `pnpm install` を実行
- コード変更後は `npx ts-node src/index.ts` で動作確認
- テスト・Lint・Formatは現状未設定のため、必要に応じて導入・実行
- 変更内容は `git` でコミット・プッシュ