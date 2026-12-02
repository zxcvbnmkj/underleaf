/** 正文是否以一级标题开头（此时页面不再单独显示标题，避免重复） */
export function startsWithH1(content: string): boolean {
  return /^\s*#\s/.test(content)
}

/** 中日韩文字：每个字算 1 */
const CJK_CHAR = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu
/** 英文等拼音文字和数字：连续的一串算 1 个词（允许 don't、e-mail 这类中间带撇号 / 连字符） */
const ALNUM = String.raw`[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}\p{N}]+`
const WORD = new RegExp(`${ALNUM}(?:['’-]${ALNUM})*`, 'gu')

/**
 * 统计笔记字数，口径与 Word / Typora 的中文字数相近：
 * 汉字每个算 1，英文单词和数字每个算 1，标点、空白和 Markdown 标记符号不计。
 * 链接和图片的地址、HTML 标签不计入。
 */
export function countWords(content: string): number {
  const text = content
    .replace(/\]\([^)]*\)/g, ']') // [文字](地址)、![说明](地址) 只留文字
    .replace(/<[^>\n]+>/g, ' ') // HTML 标签
  return (text.match(CJK_CHAR)?.length ?? 0) + (text.match(WORD)?.length ?? 0)
}
