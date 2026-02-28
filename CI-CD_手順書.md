# GitHub CI/CD 学習手順書

この手順書では、GitHub Actionsを使ったCI/CDの基本的な流れを学びます。
簡単なJavaScriptプログラムを作成し、自動的にテストを実行するCI/CDパイプラインを構築します。

## 📋 目次

1. [プロジェクトのセットアップ](#1-プロジェクトのセットアップ)
2. [簡単なJavaScriptプログラムの作成](#2-簡単なjavascriptプログラムの作成)
3. [テストの作成](#3-テストの作成)
4. [GitHub Actionsの設定](#4-github-actionsの設定)
5. [CI/CDパイプラインの実行と確認](#5-cicdパイプラインの実行と確認)
6. [次のステップ（オプション）](#6-次のステップオプション)

---

## 1. プロジェクトのセットアップ

### 1.1 package.jsonの作成

プロジェクトのルートディレクトリに `package.json` を作成します。

```json
{
  "name": "ci-cd-practice",
  "version": "1.0.0",
  "description": "CI/CD学習用プロジェクト",
  "main": "src/index.js",
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch"
  },
  "keywords": ["ci-cd", "github-actions"],
  "author": "",
  "license": "MIT",
  "devDependencies": {
    "jest": "^29.7.0"
  }
}
```

### 1.2 ディレクトリ構造の作成

以下のディレクトリ構造を作成します：

```
CI-CD_practice/
├── .github/
│   └── workflows/
│       └── ci.yml          # GitHub Actionsの設定ファイル
├── src/
│   └── index.js            # メインプログラム
├── tests/
│   └── index.test.js       # テストファイル
├── package.json
└── README.md
```

### 1.3 依存関係のインストール

ターミナルで以下のコマンドを実行：

```bash
npm install
```

---

## 2. 簡単なJavaScriptプログラムの作成

### 2.1 src/index.js の作成

簡単な計算機関数を作成します。以下のような内容にします：

```javascript
// 2つの数値を足す関数
function add(a, b) {
  return a + b;
}

// 2つの数値を引く関数
function subtract(a, b) {
  return a - b;
}

// 2つの数値を掛ける関数
function multiply(a, b) {
  return a * b;
}

// 2つの数値を割る関数
function divide(a, b) {
  if (b === 0) {
    throw new Error('ゼロで割ることはできません');
  }
  return a / b;
}

// モジュールとしてエクスポート
module.exports = {
  add,
  subtract,
  multiply,
  divide
};
```

---

## 3. テストの作成

### 3.1 tests/index.test.js の作成

Jestを使ったテストファイルを作成します：

```javascript
const { add, subtract, multiply, divide } = require('../src/index');

describe('計算機のテスト', () => {
  // add関数のテスト
  describe('add関数', () => {
    test('1 + 2 = 3', () => {
      expect(add(1, 2)).toBe(3);
    });

    test('5 + 10 = 15', () => {
      expect(add(5, 10)).toBe(15);
    });

    test('負の数の足し算', () => {
      expect(add(-1, -2)).toBe(-3);
    });
  });

  // subtract関数のテスト
  describe('subtract関数', () => {
    test('5 - 3 = 2', () => {
      expect(subtract(5, 3)).toBe(2);
    });

    test('10 - 7 = 3', () => {
      expect(subtract(10, 7)).toBe(3);
    });
  });

  // multiply関数のテスト
  describe('multiply関数', () => {
    test('3 * 4 = 12', () => {
      expect(multiply(3, 4)).toBe(12);
    });

    test('5 * 0 = 0', () => {
      expect(multiply(5, 0)).toBe(0);
    });
  });

  // divide関数のテスト
  describe('divide関数', () => {
    test('10 / 2 = 5', () => {
      expect(divide(10, 2)).toBe(5);
    });

    test('15 / 3 = 5', () => {
      expect(divide(15, 3)).toBe(5);
    });

    test('ゼロで割るとエラー', () => {
      expect(() => divide(10, 0)).toThrow('ゼロで割ることはできません');
    });
  });
});
```

### 3.2 ローカルでテストを実行

以下のコマンドでテストが正常に動作するか確認：

```bash
npm test
```

すべてのテストが成功することを確認してください。

---

## 4. GitHub Actionsの設定

### 4.1 .github/workflows/ci.yml の作成

GitHub Actionsのワークフローファイルを作成します。このファイルがCI/CDパイプラインの設定です。

```yaml
name: CI/CD Pipeline

# このワークフローをいつ実行するか
on:
  push:
    branches: [ main, master, develop ]  # これらのブランチにpushしたとき
  pull_request:
    branches: [ main, master ]           # これらのブランチへのPRを作成したとき

# ジョブの定義
jobs:
  # テストジョブ
  test:
    name: テストの実行
    runs-on: ubuntu-latest  # 実行環境（Ubuntuの最新版）
    
    steps:
      # ステップ1: コードをチェックアウト
      - name: コードをチェックアウト
        uses: actions/checkout@v3
      
      # ステップ2: Node.jsのセットアップ
      - name: Node.jsのセットアップ
        uses: actions/setup-node@v3
        with:
          node-version: '18'  # Node.jsのバージョン
      
      # ステップ3: 依存関係のインストール
      - name: 依存関係のインストール
        run: npm install
      
      # ステップ4: テストの実行
      - name: テストの実行
        run: npm test
```

### 4.2 ワークフローファイルの説明

- **name**: ワークフローの名前
- **on**: ワークフローをトリガーするイベント（push、pull_requestなど）
- **jobs**: 実行するジョブの定義
- **runs-on**: 実行環境（ubuntu-latest、windows-latest、macos-latestなど）
- **steps**: 各ステップで実行するアクション

---

## 5. CI/CDパイプラインの実行と確認

### 5.1 GitHubリポジトリへのプッシュ

1. すべてのファイルをGitにコミット：
   ```bash
   git add .
   git commit -m "CI/CDパイプラインの初期設定"
   ```

2. GitHubリポジトリにプッシュ：
   ```bash
   git push origin main
   ```
   （ブランチ名が異なる場合は適宜変更してください）

### 5.2 GitHub Actionsの確認

1. GitHubリポジトリのページにアクセス
2. 「Actions」タブをクリック
3. 左側のメニューから「CI/CD Pipeline」を選択
4. 実行中のワークフローを確認

### 5.3 ワークフローの実行結果を確認

- ✅ **緑のチェックマーク**: すべてのテストが成功
- ❌ **赤いバツマーク**: テストが失敗

各ワークフローをクリックすると、詳細なログを確認できます。

### 5.4 テストが失敗した場合

1. ローカルで `npm test` を実行してエラーを確認
2. エラーを修正
3. 再度コミット・プッシュ
4. GitHub Actionsで再度実行される

---

## 6. 次のステップ（オプション）

### 6.1 コードカバレッジの追加

テストのカバレッジ（どの程度のコードがテストされているか）を確認する：

**package.json に追加:**
```json
"scripts": {
  "test": "jest --coverage"
}
```

**ci.yml に追加:**
```yaml
- name: テストカバレッジの確認
  run: npm test
```

### 6.2 リンターの追加（ESLint）

コードの品質をチェックする：

```bash
npm install --save-dev eslint
```

**package.json に追加:**
```json
"scripts": {
  "lint": "eslint src/"
}
```

**ci.yml に追加:**
```yaml
- name: リンターの実行
  run: npm run lint
```

### 6.3 複数のNode.jsバージョンでテスト

異なるNode.jsバージョンでテストを実行：

```yaml
strategy:
  matrix:
    node-version: [16, 18, 20]
```

### 6.4 デプロイメントの追加

テストが成功したら、自動的にデプロイする設定を追加することもできます。

---

## 📝 まとめ

この手順書で学んだこと：

1. ✅ **CI（Continuous Integration）**: コードをプッシュするたびに自動的にテストが実行される
2. ✅ **GitHub Actions**: GitHub上でCI/CDパイプラインを構築する方法
3. ✅ **ワークフローファイル**: YAML形式でパイプラインを定義する
4. ✅ **自動テスト**: コードの品質を自動的にチェックする仕組み

---

## 🔗 参考リンク

- [GitHub Actions 公式ドキュメント](https://docs.github.com/ja/actions)
- [Jest 公式ドキュメント](https://jestjs.io/docs/getting-started)
- [Node.js 公式サイト](https://nodejs.org/)

---

## ❓ よくある質問

**Q: ワークフローが実行されない場合は？**
A: `.github/workflows/` ディレクトリが正しく作成されているか、ファイル名が `.yml` または `.yaml` になっているか確認してください。

**Q: テストが失敗する場合は？**
A: ローカルで `npm test` を実行して、エラーメッセージを確認してください。GitHub Actionsのログも詳細なエラー情報を表示します。

**Q: 他の言語でも使えますか？**
A: はい、GitHub Actionsは様々な言語に対応しています。Node.jsのセットアップ部分を他の言語のセットアップに変更すれば使用できます。

