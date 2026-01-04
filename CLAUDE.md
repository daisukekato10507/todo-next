#テストコード作成時の厳守事項

##　絶対に守ってください

###　テストコードの品質
-テストは必ず実際の機能を検証すること
-'except(true).toBe(true)'のようない意味のないアサーションは絶対に書かない
-各テストケースは具体的な入力と期待される出力を検証すること
-モックは必要最小限にとどめ、実際の動作に近い形でテストすること

###ハードコーディングの禁止
-テストを通すためだけのハードコードは絶対に禁止
-本番コードに'if(testMode)'のような条件分岐は入れない
-テスト用の特別な値（マジックナンバー）を本番コードに埋め込まない
-環境変数や設定ファイルを使用して、テスト環境と本番環境を適切に分離すること

###テスト実装の原則
-テストが失敗する状態から始めること(Red-Green-Refactor)
-境界値、異常系、エラーケースを必ずテストすること
-カバレッジだけでなく実際の品質を重視すること
-テストケース名は内をテストしているか明確に記述すること

##実装前の確認
-機能の使用を正しく理解してからテストを書くこと
-不明な点があれば、仮の実装ではなくユーザに確認すること







# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
npm run dev      # Start development server on http://localhost:3000
npm run build    # Build production bundle
npm run start    # Start production server
npm run lint     # Run ESLint
npm run test     # Run tests in watch mode
npm run test:run # Run tests once
npm run test:ui  # Run tests with UI
```

## Architecture

This is a simple TODO list application built with Next.js 15 App Router.

### Tech Stack
- Next.js 15.1.0 (App Router)
- React 19
- TypeScript 5.7
- Tailwind CSS 3.4
- Vitest 2.1.8 (Testing framework)
- React Testing Library (Component testing)

### Application Structure

The application uses a client-side state management approach:

- `app/page.tsx`: Main TODO application component using React useState hook for state management
  - Todo type: `{ id: number, text: string, completed: boolean }`
  - State is client-side only (no persistence)
  - IDs generated using `Date.now()`

- `app/layout.tsx`: Root layout with metadata and global styles
  - Language set to Japanese (`lang="ja"`)
  - Includes global CSS with Tailwind directives

### Key Implementation Details

- All TODO logic is contained in a single client component (`"use client"` directive)
- No server components or API routes
- No data persistence (state resets on page refresh)
- Tailwind CSS for all styling (no custom CSS modules)
- Path alias `@/*` maps to root directory

### TypeScript Configuration

- Strict mode enabled
- Path alias: `@/*` resolves to project root
- Module resolution: bundler
- Target: ES2017

### Testing

- Test files: `**/*.test.tsx` or `**/*.spec.tsx`
- Vitest config: `vitest.config.mts` (must use .mts extension for ESM compatibility)
- Test setup: `vitest.setup.ts` configures @testing-library/jest-dom
- All tests use React Testing Library for component testing
- Tests cover: initial rendering, adding todos, completing todos, deleting todos, statistics display
