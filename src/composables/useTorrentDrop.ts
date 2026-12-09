/**
 * @fileoverview Files dragged onto a window: the main window and the add-task
 * window both accept .torrent files and say so while they are dragged over.
 *
 * Each window runs its own page, so the drag state below belongs to the window
 * that loaded this module.
 */
import { invoke } from '@tauri-apps/api/core'
import { readonly, ref } from 'vue'
import { getCurrentWebview } from '@tauri-apps/api/webview'
import type { UnlistenFn } from '@tauri-apps/api/event'
import { logger } from '@shared/logger'
import { createBatchItem, detectKind } from '@shared/utils/batchHelpers'
import type { BatchItem } from '@shared/types'

/** What the files being dragged over the window would do when dropped. */
export type TorrentDragState = 'none' | 'accept' | 'reject' | 'folder'

const dragState = ref<TorrentDragState>('none')

/** Drag state of this window, shown by `TorrentDropOverlay`. */
export const torrentDragState = readonly(dragState)

export interface TorrentDropTarget {
  /** Adds the dropped torrents; returns how many were already pending. */
  folderDrop?: (path: string) => void | Promise<void>
  folderRegion?: string
  torrentRegion?: string
  enqueue: (items: BatchItem[]) => number
  warn: (message: string) => void
  t: (key: string) => string
}

function isTorrent(path: string): boolean {
  return detectKind(path) === 'torrent'
}

/** Listens for files dragged onto this window and adds the torrents among them. */
export function listenForTorrentDrops({ enqueue, warn, t, folderDrop, folderRegion, torrentRegion }: TorrentDropTarget): Promise<UnlistenFn> {
  let paths: string[] = []
  let folder = false
  let generation = 0
  return getCurrentWebview().onDragDropEvent(async ({ payload }) => {
    const inside = (selector: string | undefined) => {
      if (!selector) return true
      if (!('position' in payload)) return false
      const rect = document.querySelector(selector)?.getBoundingClientRect()
      const x = payload.position.x / window.devicePixelRatio
      const y = payload.position.y / window.devicePixelRatio
      return !!rect && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
    }
    const updateState = () => {
      if (folderDrop && inside(folderRegion) && folder) dragState.value = 'folder'
      else if (!inside(torrentRegion) || (folderRegion && inside(folderRegion))) dragState.value = 'none'
      else dragState.value = paths.some(isTorrent) ? 'accept' : 'reject'
    }
    switch (payload.type) {
      case 'enter': {
        paths = payload.paths
        folder = false
        const current = ++generation
        updateState()
        if (folderDrop && paths.length === 1 && !paths.some(isTorrent)) {
          const isDir = await invoke<boolean>('check_path_is_dir', { path: paths[0] }).catch(() => false)
          if (current === generation) {
            folder = isDir
            // The next over event uses the current pointer position.
          }
        }
        return
      }
      case 'over':
        updateState()
        return
      case 'leave':
        generation++
        paths = []
        folder = false
        dragState.value = 'none'
        return
      case 'drop': {
        generation++
        paths = []
        folder = false
        dragState.value = 'none'
        if (folderDrop && inside(folderRegion) && payload.paths.length === 1) {
          const path = payload.paths[0]
          if (await invoke<boolean>('check_path_is_dir', { path })) {
            await folderDrop(path)
            return
          }
        }
        if (!inside(torrentRegion) || (folderRegion && inside(folderRegion))) return
        const torrents = payload.paths.filter(isTorrent)
        if (torrents.length < payload.paths.length) warn(t('task.drop-torrent-only'))
        if (torrents.length === 0) return
        logger.info('DragDrop', `dropped ${torrents.length} file(s): [${torrents.join(', ')}]`)
        if (enqueue(torrents.map((path) => createBatchItem('torrent', path))) > 0) warn(t('task.duplicate-task'))
      }
    }
  })
}
