<script setup lang="ts">
/** Browser-to-desktop campaign with direct store and package downloads. */
import { ref, useId, watch } from 'vue'
import { invoke } from '@tauri-apps/api/core'
import { useI18n } from 'vue-i18n'
import { usePanelEntrance } from '@/composables/usePanelEntrance'
import { NButton, NIcon, NModal } from 'naive-ui'
import {
  CloseOutline,
  DownloadOutline,
  LogoChrome,
  PlayCircleOutline,
  RefreshOutline,
  SpeedometerOutline,
} from '@vicons/ionicons5'
import { useAppMessage } from '@/composables/useAppMessage'
import { getErrorMessage } from '@shared/utils/errorMessage'
// Optimized from rayburst-connect/docs/brand/banner.png, without cropping the artwork.
import banner from '@/assets/extension-banner.webp'

const props = defineProps<{ show: boolean; downloading?: boolean }>()
const emit = defineEmits<{ close: []; download: [] }>()
const brandLogo = '/logo.svg'
const { t, locale } = useI18n()
const message = useAppMessage()
const panelId = useId()
const entering = usePanelEntrance(() => props.show)
const imageLoaded = ref(false)
const imageFailed = ref(false)
const latestVersion = ref('')
const isLatest = ref(false)
const checking = ref(false)

async function refreshVersion() {
  const version = await invoke<string>('browser_extension_latest_version')
  const status = await invoke<string>('browser_extension_status', { latestVersion: version })
  latestVersion.value = version
  isLatest.value = status === 'latest'
}

watch(() => props.show, (show, _, onCleanup) => {
  if (!show) return
  latestVersion.value = ''
  isLatest.value = false
  void checkUpdate(false)
  const timer = setInterval(async () => {
    if (!latestVersion.value || latestVersion.value === '—' || checking.value) return
    try {
      isLatest.value = await invoke<string>('browser_extension_status', { latestVersion: latestVersion.value }) === 'latest'
    } catch { isLatest.value = false }
  }, 2000)
  onCleanup(() => clearInterval(timer))
}, { immediate: true })

async function checkUpdate(notify = true, download = false) {
  if (checking.value || props.downloading) return
  checking.value = true
  try {
    await refreshVersion()
    if (isLatest.value) {
      if (notify) message.success(locale.value.startsWith('zh') ? '已是最新版本，无需下载' : 'Already up to date')
    } else if (download) {
      emit('download')
    } else if (notify) {
      message.info(locale.value.startsWith('zh') ? '可下载最新插件' : 'Latest extension available to download')
    }
  } catch (error) {
    isLatest.value = false
    latestVersion.value = '—'
    if (notify) message.error(getErrorMessage(error))
  } finally {
    checking.value = false
  }
}
</script>

<template>
  <NModal :show="show" transform-origin="center" @update:show="(visible: boolean) => !visible && emit('close')">
    <div
      class="extension-panel"
      :class="{ 'panel-entering': entering }"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="`${panelId}-title`"
      :aria-describedby="`${panelId}-description`"
    >
      <button type="button" class="extension-close" tabindex="0" :aria-label="t('app.close')" @click="emit('close')">
        <NIcon :size="18" :component="CloseOutline" aria-hidden="true" />
      </button>
      <h2 :id="`${panelId}-title`" class="extension-accessible-title">Rayburst Connect</h2>
      <!-- The artwork is the panel's backdrop and arrives with it: fading it would show
           the panel's own two-tone background through it. -->
      <div class="extension-artwork" aria-hidden="true">
        <img
          v-if="!imageFailed"
          :src="banner"
          width="1600"
          height="400"
          alt=""
          decoding="async"
          :class="{ loaded: imageLoaded }"
          @load="imageLoaded = true"
          @error="imageFailed = true"
        />
        <div v-else class="extension-artwork-fallback">
          <img :src="brandLogo" width="48" height="48" alt="" />
          <span>Rayburst Connect</span>
        </div>
      </div>

      <div class="extension-body">
        <div class="extension-copy">
          <h3 class="entrance" style="--entrance: 1">{{ t('extension.install') }}</h3>
          <p :id="`${panelId}-description`" class="entrance" style="--entrance: 2">
            {{ t('extension.description') }}
          </p>
          <ul class="extension-features">
            <li class="entrance" style="--entrance: 3">
              <NIcon :size="18" :component="PlayCircleOutline" aria-hidden="true" />
              <span>{{ t('extension.media-preview') }}</span>
            </li>
            <li class="entrance" style="--entrance: 4">
              <NIcon :size="18" :component="SpeedometerOutline" aria-hidden="true" />
              <span>{{ t('extension.browser-controls') }}</span>
            </li>
          </ul>
        </div>
        <nav class="extension-stores" :aria-label="t('extension.install')">
          <button type="button" class="extension-store entrance" style="--entrance: 1" :disabled="downloading || checking" :aria-busy="downloading || checking" @click="checkUpdate(true, true)">
            <span class="extension-store-icon"><NIcon :size="26" :component="LogoChrome" aria-hidden="true" /></span>
            <span class="extension-store-label">
              <strong>{{ locale.startsWith('zh') ? '下载插件到本地' : 'Download extension locally' }}</strong>
            </span>
            <span class="extension-latest-version">{{ isLatest ? (locale.startsWith('zh') ? '当前版本号:' : 'Current version:') : (locale.startsWith('zh') ? '当前最新版本号:' : 'Latest version:') }}{{ latestVersion || '…' }}{{ isLatest ? (locale.startsWith('zh') ? '（最新）' : ' (latest)') : '' }}</span>
            <NIcon class="extension-store-arrow" :size="16" :component="DownloadOutline" aria-hidden="true" />
          </button>
        </nav>
      </div>
      <footer class="extension-footer entrance entrance--fade" style="--entrance: 5">
        <NButton class="extension-settings" text  :disabled="checking || downloading" @click="checkUpdate()">
          <template #icon><NIcon :component="RefreshOutline" aria-hidden="true" /></template>
          {{ locale.startsWith('zh') ? '检测更新' : 'Check for updates' }}
        </NButton>
      </footer>
    </div>
  </NModal>
</template>

<style scoped>
.extension-panel {
  position: relative;
  box-sizing: border-box;
  width: min(760px, calc(100vw - 32px));
  max-height: calc(100dvh - 48px);
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: start;
  color: var(--m3-on-surface);
  /* The banner's deep violet; its edge continues into the panel's border. */
  --extension-stage: #1d0d3b;
  --extension-art-height: calc(min(760px, 100vw - 32px) / 4);
  border-radius: var(--radius-2xl);
  border: 1px solid transparent;
  /* Solid: a backdrop blur makes WebKitGTK flicker on some GPUs (#705).
     Border and background stay dark behind the banner's opaque top, so no
     light rim or corner seam frames it; the fade below still meets the panel. */
  background:
    linear-gradient(
        to bottom,
        var(--extension-stage) calc(var(--extension-art-height) * 0.5),
        var(--m3-surface-container-high) 0
      )
      padding-box,
    linear-gradient(
        to bottom,
        var(--extension-stage) calc(var(--extension-art-height) * 0.7),
        var(--m3-outline-variant) var(--extension-art-height)
      )
      border-box;
  box-shadow:
    0 8px 32px var(--m3-shadow),
    0 0 0 1px color-mix(in srgb, var(--m3-on-surface) 8%, transparent);
}
.extension-accessible-title {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.extension-close {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 50%;
  /* A light disc stands out on the dark banner it always sits on. */
  background: rgb(255 255 255 / 0.8);
  color: var(--extension-stage);
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.4);
  cursor: pointer;
  transition:
    background-color var(--task-motion-enter) var(--task-motion-ease),
    color var(--task-motion-enter) var(--task-motion-ease);
}
.extension-close:hover {
  background: #fff;
  color: var(--extension-stage);
}
.extension-artwork {
  aspect-ratio: 4 / 1;
  overflow: hidden;
  border-radius: calc(var(--radius-2xl) - 1px) calc(var(--radius-2xl) - 1px) 0 0;
  background: var(--extension-stage);
  /* The dark stage dissolves into the panel instead of ending on a hard edge. */
  -webkit-mask-image: linear-gradient(to bottom, #000 74%, rgb(0 0 0 / 0.55) 88%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, #000 74%, rgb(0 0 0 / 0.55) 88%, transparent);
  mask-image: linear-gradient(to bottom, #000 74%, rgb(0 0 0 / 0.55) 88%, transparent);
}
.extension-artwork > img {
  display: block;
  width: 100%;
  height: auto;
  opacity: 0;
  transition: opacity var(--task-motion-enter) var(--task-motion-ease);
}
.extension-artwork > img.loaded {
  opacity: 1;
}
.extension-artwork-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  height: 100%;
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: #f4ecff;
}
.extension-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(max-content, 1.2fr);
  align-items: center;
  gap: 28px;
  padding: 24px 28px;
}
.extension-copy h3 {
  margin: 0;
  font-size: var(--font-size-3xl);
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: -0.4px;
  text-wrap: balance;
}
.extension-copy p {
  margin: 10px 0 18px;
  color: var(--m3-on-surface-variant);
  line-height: 1.65;
}
.extension-features {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: var(--font-size-sm);
}
.extension-features li {
  display: flex;
  align-items: center;
  gap: 8px;
  line-height: 1.5;
}
.extension-features :deep(.n-icon) {
  flex-shrink: 0;
  color: var(--m3-primary);
}
.extension-stores {
  display: grid;
  gap: 8px;
}
.extension-store {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 60px;
  padding: 10px 14px;
  border: 1px solid var(--m3-outline-variant);
  border-radius: var(--radius-lg);
  background: var(--m3-surface-container-lowest);
  color: var(--m3-on-surface);
  text-decoration: none;
  transition:
    background-color var(--task-motion-enter) var(--task-motion-ease),
    color var(--task-motion-enter) var(--task-motion-ease),
    border-color var(--task-motion-enter) var(--task-motion-ease);
}
.extension-store { text-align: start; cursor: pointer; }
.extension-store:disabled { opacity: 0.6; cursor: wait; }
.extension-store:hover {
  border-color: var(--m3-primary);
  background: var(--m3-primary-container);
  color: var(--m3-on-primary-container);
}
.extension-store-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  color: var(--m3-primary);
}
.extension-store-label {
  display: grid;
  flex: 1;
  min-width: max-content;
  gap: 2px;
}
.extension-store-label strong {
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
}
.extension-store-label > span {
  font-size: var(--font-size-xs);
  color: var(--m3-on-surface-variant);
}
.extension-latest-version {
  flex-shrink: 0;
  font-size: var(--font-size-xs);
  color: var(--m3-on-surface-variant);
  white-space: nowrap;
}
.extension-store-arrow {
  flex-shrink: 0;
  color: var(--m3-primary);
  transition: transform var(--task-motion-enter) var(--task-motion-ease);
}
.extension-store:hover .extension-store-arrow {
  transform: translate(1px, -1px);
}
.extension-store:focus-visible,
.extension-close:focus-visible,
.extension-packages:focus-visible {
  outline: 2px solid var(--m3-primary);
  outline-offset: 2px;
}
.extension-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 14px 28px;
  border-top: 1px solid var(--m3-outline-variant);
  background: var(--m3-surface-container);
}
.extension-packages {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--m3-primary);
  font-size: var(--font-size-sm);
  text-decoration: none;
}
.extension-packages:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.extension-settings {
  font-size: var(--font-size-sm);
}
@media (max-width: 699px) {
  .extension-body {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 20px;
  }
  .extension-copy h3 {
    font-size: var(--font-size-2xl);
  }
  .extension-copy p {
    margin-bottom: 12px;
  }
  .extension-footer {
    padding: 14px 20px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .extension-panel,
  .extension-panel * {
    transition-duration: 1ms !important;
    animation: none !important;
  }
}
</style>
