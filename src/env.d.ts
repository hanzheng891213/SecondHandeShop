/// <reference types="@dcloudio/types" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

declare interface Uni {
  $cloud: {
    callFunction<T>(options: {
      name: string
      data?: Record<string, unknown>
    }): Promise<{ result: T }>
    uploadFile(options: {
      cloudPath: string
      filePath: string
    }): Promise<{ fileID: string }>
    getTempFileURL(options: {
      fileList: string[]
    }): Promise<{ fileList: { fileID: string; tempFileURL: string }[] }>
    database(): {
      collection(name: string): {
        where(condition: Record<string, unknown>): {
          get(): Promise<{ data: unknown[] }>
        }
        add(options: { data: Record<string, unknown> }): Promise<{ _id: string }>
        doc(id: string): {
          get(): Promise<{ data: unknown }>
          update(options: { data: Record<string, unknown> }): Promise<void>
          remove(): Promise<void>
          watch(options: {
            onChange(snapshot: { docs: unknown[] }): void
            onError(err: Error): void
          }): void
        }
        orderBy(field: string, order: 'asc' | 'desc'): {
          skip(n: number): {
            limit(n: number): {
              get(): Promise<{ data: unknown[] }>
            }
          }
        }
        skip(n: number): {
          limit(n: number): {
            get(): Promise<{ data: unknown[] }>
          }
        }
      }
    }
  }
}

declare let uni: Uni
