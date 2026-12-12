// 内容嗅探：无后缀 / 未知类型的文件会先按文本读取，这里判断它是否其实是二进制。
// 只看开头一段，避免大文件全量扫描；阈值取 10%，足以区分正常文本和压缩/可执行内容。
export function looksBinary(s: string, sampleSize = 8192): boolean {
  if (!s) return false
  const sample = s.length > sampleSize ? s.slice(0, sampleSize) : s
  if (sample.includes('\u0000')) return true

  let suspicious = 0
  for (let i = 0; i < sample.length; i++) {
    const c = sample.charCodeAt(i)
    // U+FFFD（UTF-8 解码失败）、除 \t \n \v \f \r 外的控制字符
    if (c === 0xfffd || c < 0x09 || (c > 0x0d && c < 0x20)) suspicious++
  }
  return suspicious / sample.length > 0.1
}
