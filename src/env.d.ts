/// <reference types="vite/client" />
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}
declare module 'monaco-editor/editor/editor.worker.js?worker' {
  const WorkerFactory: new () => Worker
  export default WorkerFactory
}
declare module 'monaco-editor/languages/definitions/php/register'
declare module 'monaco-editor/languages/definitions/html/register'
declare module 'monaco-editor/languages/definitions/shell/register'
