const fs = require('fs');
const path = require('path');

/**
 * Markdownの見出しからアンカーIDを生成
 * GitHubのMarkdown形式に合わせる
 */
function generateAnchor(text) {
  return text
    .toLowerCase()
    .replace(/[\/]/g, '')      // スラッシュを削除
    .replace(/[^\w\s\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF-]/g, '') // 英数字、日本語、ハイフン以外を削除
    .replace(/\s+/g, '-')      // スペースをハイフンに
    .replace(/-+/g, '-')       // 連続するハイフンを1つに
    .replace(/^-|-$/g, '');    // 先頭・末尾のハイフンを削除
}

/**
 * Markdownファイルから目次を生成
 */
function generateTOC(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  
  const headings = [];
  let tocStartLine = -1;
  let tocEndLine = -1;
  
  // 既存の目次セクションを検出
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].match(/^##\s+目次/)) {
      tocStartLine = i;
    }
    if (tocStartLine !== -1 && lines[i].match(/^---$/)) {
      tocEndLine = i;
      break;
    }
  }
  
  // 見出しを抽出（目次セクションは除外）
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(/^(#{1,6})\s+(.+)$/);
    
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      
      // 目次セクション自体は除外
      if (text === '目次') {
        continue;
      }
      
      headings.push({ level, text, lineNumber: i });
    }
  }
  
  // 目次を生成
  let toc = '## 目次\n\n';
  
  headings.forEach((heading) => {
    // レベル2（##）を基準にインデントを計算
    const indent = '  '.repeat(Math.max(0, heading.level - 2));
    const anchor = generateAnchor(heading.text);
    const link = `- [${heading.text}](#${anchor})`;
    
    toc += indent + link + '\n';
  });
  
  toc += '\n---\n';
  
  // ファイルを更新
  if (tocStartLine !== -1 && tocEndLine !== -1) {
    // 既存の目次セクションを置き換え
    const beforeTOC = lines.slice(0, tocStartLine);
    const afterTOC = lines.slice(tocEndLine + 1);
    const newContent = beforeTOC.join('\n') + '\n' + toc + '\n' + afterTOC.join('\n');
    fs.writeFileSync(filePath, newContent, 'utf-8');
    console.log(`✅ 目次を更新しました: ${filePath}`);
  } else {
    // 目次セクションが見つからない場合は先頭に追加
    const titleLine = lines.findIndex(line => line.match(/^#\s+/));
    if (titleLine !== -1) {
      const before = lines.slice(0, titleLine + 1);
      const after = lines.slice(titleLine + 1);
      const newContent = before.join('\n') + '\n\n' + toc + '\n' + after.join('\n');
      fs.writeFileSync(filePath, newContent, 'utf-8');
      console.log(`✅ 目次を追加しました: ${filePath}`);
    }
  }
}

// コマンドライン引数からファイルパスを取得
const filePath = process.argv[2];

if (!filePath) {
  console.error('❌ 使用方法: node scripts/generate-toc.js <markdown-file>');
  process.exit(1);
}

const fullPath = path.resolve(filePath);

if (!fs.existsSync(fullPath)) {
  console.error(`❌ ファイルが見つかりません: ${fullPath}`);
  process.exit(1);
}

generateTOC(fullPath);

