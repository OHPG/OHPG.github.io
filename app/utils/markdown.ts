/**
 * 轻量 Markdown → HTML 转换器。
 *
 * 仅覆盖本项目法律文档（privacy.md / terms.md）实际用到的语法，
 * 刻意不引入第三方 Markdown 库以减少依赖与构建风险：
 *   - 标题：# / ## / ###
 *   - 无序列表：- 开头
 *   - 有序列表：1. 开头（按出现顺序重新编号）
 *   - 加粗：**text**
 *   - 分隔线：单独一行的 ---
 *   - 其余非空行作为段落
 *
 * 输入为项目内自有的可信 Markdown，这里对纯文本做 HTML 转义，
 * 仅加粗产生受控标签，避免注入风险。
 */

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/** 行内转换：先转义，再把 **text** 变为 <strong>。 */
function renderInline(text: string): string {
  const escaped = escapeHtml(text)
  return escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
}

export function renderMarkdown(source: string): string {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const html: string[] = []

  // 列表缓冲：记录当前列表类型与条目
  let listType: 'ul' | 'ol' | null = null
  let listItems: string[] = []

  const flushList = () => {
    if (!listType) return
    const inner = listItems.map((item) => `<li>${item}</li>`).join('')
    html.push(`<${listType}>${inner}</${listType}>`)
    listType = null
    listItems = []
  }

  for (const rawLine of lines) {
    const line = rawLine.trimEnd()
    const trimmed = line.trim()

    // 空行：结束当前列表块
    if (trimmed === '') {
      flushList()
      continue
    }

    // 分隔线
    if (/^-{3,}$/.test(trimmed)) {
      flushList()
      html.push('<hr />')
      continue
    }

    // 标题
    const heading = /^(#{1,6})\s+(.*)$/.exec(trimmed)
    if (heading) {
      flushList()
      const level = heading[1]!.length
      html.push(`<h${level}>${renderInline(heading[2]!)}</h${level}>`)
      continue
    }

    // 有序列表项：1. xxx
    const ordered = /^\d+\.\s+(.*)$/.exec(trimmed)
    if (ordered) {
      if (listType && listType !== 'ol') flushList()
      listType = 'ol'
      listItems.push(renderInline(ordered[1]!))
      continue
    }

    // 无序列表项：- xxx
    const unordered = /^-\s+(.*)$/.exec(trimmed)
    if (unordered) {
      if (listType && listType !== 'ul') flushList()
      listType = 'ul'
      listItems.push(renderInline(unordered[1]!))
      continue
    }

    // 普通段落
    flushList()
    html.push(`<p>${renderInline(trimmed)}</p>`)
  }

  flushList()
  return html.join('\n')
}
