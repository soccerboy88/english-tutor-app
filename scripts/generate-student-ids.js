#!/usr/bin/env node

/**
 * 生徒 ID を自動生成するスクリプト
 *
 * 使用方法:
 * node scripts/generate-student-ids.js 79
 */

const fs = require('fs');
const path = require('path');

const numStudents = parseInt(process.argv[2]) || 79;

// 生徒 ID を生成
const studentIds = Array.from({ length: numStudents }, (_, i) => {
  const num = String(i + 1).padStart(3, '0');
  return `STU${num}`;
});

// CSV フォーマットで出力
const csv = `生徒ID\n${studentIds.join('\n')}`;

// ファイルに保存
const outputPath = path.join(__dirname, '..', 'student_ids.csv');
fs.writeFileSync(outputPath, csv, 'utf-8');

console.log(`✓ ${numStudents} 個の生徒 ID を生成しました`);
console.log(`✓ ファイル: ${outputPath}`);
console.log('\n生成された ID:');
console.log(studentIds.join(', '));
console.log('\nこれらの ID を生徒に配布してください。');
