/**
 * Tiny, dependency-free, single-pass syntax highlighter for read-only lesson code.
 * Every character is matched once and HTML-escaped; no regex runs over generated markup.
 * The interactive playground uses Monaco instead.
 */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const KW = 'abstract|array|as|bool|break|case|catch|class|const|continue|declare|default|do|echo|else|elseif|enum|extends|false|final|finally|float|fn|for|foreach|function|if|implements|instanceof|int|interface|match|mixed|namespace|new|null|private|protected|public|readonly|return|self|static|string|switch|throw|trait|true|try|use|void|while|yield|let|var|await|async|export|import|from'

const RULES: [cls: string, src: string][] = [
  ['c', String.raw`\{\{--[\s\S]*?--\}\}|\/\*[\s\S]*?\*\/|\/\/[^\n]*|(?<=^|\s)#(?!\[)[^\n]*`],
  ['s', String.raw`'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"`],
  ['a', String.raw`@[a-zA-Z]+|\b(?:wire|x)[:-][a-z][a-z.:-]*`],
  ['v', String.raw`\$[a-zA-Z_]\w*`],
  ['k', String.raw`\b(?:${KW})\b`],
  ['t', String.raw`\b[A-Z][A-Za-z0-9_]+\b`],
  ['n', String.raw`\b\d+(?:\.\d+)?\b`],
]
const COMBINED = new RegExp(RULES.map(([, s]) => `(${s})`).join('|'), 'g')

export function highlight(code: string, lang: string): string {
  if (lang === 'text' || lang === 'json' || lang === 'env' || lang === 'sql') {
    return esc(code).replace(/(^|\n)(\s*(?:#|--).*)/g, '$1<span class="tok-c">$2</span>')
  }
  let out = ''
  let last = 0
  for (const m of code.matchAll(COMBINED)) {
    const idx = m.index ?? 0
    out += esc(code.slice(last, idx))
    const group = m.slice(1).findIndex(g => g !== undefined)
    out += `<span class="tok-${RULES[group][0]}">${esc(m[0])}</span>`
    last = idx + m[0].length
  }
  return out + esc(code.slice(last))
}

/** "5-8" -> [5,6,7,8] */
export function parseLines(spec: string): number[] {
  const [a, b] = spec.split('-').map(Number)
  if (!b) return [a]
  return Array.from({ length: b - a + 1 }, (_, i) => a + i)
}
