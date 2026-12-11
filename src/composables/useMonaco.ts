/**
 * Lazily loads Monaco (only on pages that need it) with PHP, HTML and shell syntax.
 * Monaco provides editing + highlighting only — no PHP is executed in the browser.
 */
type MonacoNS = typeof import('monaco-editor/editor/editor.api')
let loading: Promise<MonacoNS> | null = null

export function loadMonaco(): Promise<MonacoNS> {
  if (!loading) {
    loading = (async () => {
      const [monaco, { default: EditorWorker }] = await Promise.all([
        import('monaco-editor/editor/editor.api'),
        import('monaco-editor/editor/editor.worker.js?worker'),
        import('monaco-editor/languages/definitions/php/register'),
        import('monaco-editor/languages/definitions/html/register'),
        import('monaco-editor/languages/definitions/shell/register'),
      ])
      ;(self as unknown as { MonacoEnvironment: unknown }).MonacoEnvironment = { getWorker: () => new EditorWorker() }
      monaco.editor.defineTheme('lea-dark', {
        base: 'vs-dark', inherit: true,
        rules: [
          { token: 'comment', foreground: '6B8A82', fontStyle: 'italic' },
          { token: 'keyword', foreground: 'F5B82E' },
          { token: 'string', foreground: '7DD3A8' },
          { token: 'variable', foreground: '93C5FD' },
          { token: 'number', foreground: 'FCA5A5' },
        ],
        colors: { 'editor.background': '#060A09', 'editor.lineHighlightBackground': '#0D4A4240', 'editorLineNumber.foreground': '#4D6660', 'editorCursor.foreground': '#F5B82E' },
      })
      return monaco
    })()
  }
  return loading
}
