<script setup lang="ts">
/** Persistent task navigation and application destinations. */
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import MTooltip from '@/components/common/MTooltip.vue'
import { NIcon } from 'naive-ui'
import {
  ChevronBackOutline,
  ChevronForwardOutline,
  ExtensionPuzzleOutline,
  InformationCircleOutline,
  SettingsOutline,
  RefreshOutline,
  LinkOutline,
} from '@vicons/ionicons5'
import { invoke } from '@tauri-apps/api/core'
import { useAppMessage } from '@/composables/useAppMessage'
import { useAppStore } from '@/stores/app'
import { useTaskStore } from '@/stores/task'
import { usePreferenceStore } from '@/stores/preference'
import SidebarCount from './SidebarCount.vue'
import { useTaskDestinations } from './navigation'

const props = defineProps<{ compact?: boolean; collapsible?: boolean; extensionsOpen?: boolean }>()

const emit = defineEmits<{ 'show-about': []; 'show-extensions': []; 'toggle-collapsed': [] }>()
const { t } = useI18n()
const route = useRoute()
const taskDestinations = useTaskDestinations()
const collapseLabel = computed(() =>
  props.compact ? t('navigation.expand-sidebar') : t('navigation.collapse-sidebar'),
)
const tasks = useTaskStore()
const appStore = useAppStore()
const message = useAppMessage()
const { locale } = useI18n()
const associationLabel = computed(() => locale.value.startsWith('zh') ? '关联' : 'Associate')
async function associate() {
  try {
    const path = await invoke<string>('associate_current_executable')
    message.success(`${associationLabel.value}: ${path}`)
  } catch (error) {
    message.error(String(error))
  }
}
const extensionStatus = ref('offline')
let extensionStatusTimer: ReturnType<typeof setInterval> | undefined
async function refreshExtensionStatus() {
  try { extensionStatus.value = await invoke<string>('browser_extension_status') }
  catch { extensionStatus.value = 'offline' }
}
onMounted(() => {
  void refreshExtensionStatus()
  extensionStatusTimer = setInterval(refreshExtensionStatus, 2000)
})
onUnmounted(() => clearInterval(extensionStatusTimer))
const preferences = usePreferenceStore()
const isSettings = computed(() => route.matched.some((record) => record.name === 'preference'))
</script>

<template>
  <nav
    class="sidebar"
    :class="{ compact, counts: preferences.config.sidebarTaskCounts }"
    :aria-label="t('app.task-list')"
  >
    <div class="sidebar-scopes">
      <MTooltip v-for="item in taskDestinations" :key="item.key" placement="right" :disabled="!compact">
        <template #trigger>
          <RouterLink
            :to="{ name: 'task', params: { status: item.key } }"
            class="sidebar-item"
            active-class="active"
            :aria-label="
              preferences.config.sidebarTaskCounts ? `${item.label} ${tasks.taskCounts[item.key]}` : item.label
            "
          >
            <NIcon :size="18" aria-hidden="true"><component :is="item.icon" /></NIcon>
            <span class="sidebar-label">{{ item.label }}</span>
            <Transition name="sidebar-count">
              <SidebarCount v-if="preferences.config.sidebarTaskCounts" :value="tasks.taskCounts[item.key]" />
            </Transition>
          </RouterLink>
        </template>
        {{ item.label }}
      </MTooltip>
    </div>
    <div class="sidebar-bottom">
      <MTooltip placement="right" :disabled="!compact">
        <template #trigger>
          <button type="button" class="sidebar-item" :aria-label="(locale.startsWith('zh') ? '更新' : 'Update')" @click="appStore.requestUpdateCheck()">
            <NIcon :size="18" aria-hidden="true"><RefreshOutline /></NIcon>
            <span class="sidebar-label update-label">{{ (locale.startsWith('zh') ? '更新' : 'Update') }}</span>
            <span v-if="appStore.availableUpdate" class="update-indicator">
              <span v-if="!compact" class="update-version">v{{ appStore.availableUpdate.version }}</span>
              <span class="update-dot" />
            </span>
          </button>
        </template>
        {{ (locale.startsWith('zh') ? '更新' : 'Update') }}
      </MTooltip>
      <MTooltip placement="right" :disabled="!compact">
        <template #trigger>
          <button type="button" class="sidebar-item" :aria-label="associationLabel" @click="associate">
            <NIcon :size="18" aria-hidden="true"><LinkOutline /></NIcon>
            <span class="sidebar-label">{{ associationLabel }}</span>
          </button>
        </template>
        {{ associationLabel }}
      </MTooltip>
      <MTooltip placement="right" :disabled="!compact">
        <template #trigger>
          <RouterLink
            :to="{ name: 'preference-general' }"
            class="sidebar-item"
            :class="{ active: isSettings }"
            :aria-label="t('navigation.settings')"
            :aria-current="isSettings ? 'page' : undefined"
          >
            <NIcon :size="18" aria-hidden="true"><SettingsOutline /></NIcon>
            <span class="sidebar-label">{{ t('navigation.settings') }}</span>
          </RouterLink>
        </template>
        {{ t('navigation.settings') }}
      </MTooltip>
      <MTooltip placement="right" :disabled="!compact || extensionsOpen">
        <template #trigger>
          <button
            type="button"
            class="sidebar-item"
            :class="{ active: extensionsOpen }"
            :aria-label="t('navigation.extensions')"
            :aria-expanded="!!extensionsOpen"
            aria-haspopup="dialog"
            @click="emit('show-extensions')"
          >
            <NIcon :size="18" aria-hidden="true"><ExtensionPuzzleOutline /></NIcon>
            <span class="sidebar-label">{{ t('navigation.extensions') }}</span>
            <span class="update-indicator">
              <span v-if="!compact" class="update-version">{{ extensionStatus === 'offline' ? (locale.startsWith('zh') ? '未连接' : 'Offline') : extensionStatus === 'update' ? (locale.startsWith('zh') ? '有更新' : 'Update') : (locale.startsWith('zh') ? '已连接' : 'Connected') }}</span>
              <span class="update-dot" :class="{ 'extension-update-dot': extensionStatus === 'update', 'extension-offline-dot': extensionStatus === 'offline' }" />
            </span>
          </button>
        </template>
        {{ t('navigation.extensions') }}
      </MTooltip>
      <MTooltip placement="right" :disabled="!compact">
        <template #trigger>
          <button type="button" class="sidebar-item" :aria-label="t('navigation.about')" @click="emit('show-about')">
            <NIcon :size="18" aria-hidden="true"><InformationCircleOutline /></NIcon>
            <span class="sidebar-label">{{ t('navigation.about') }}</span>
          </button>
        </template>
        {{ t('navigation.about') }}
      </MTooltip>
      <MTooltip v-if="collapsible" placement="right" :disabled="!compact">
        <template #trigger>
          <button
            type="button"
            class="sidebar-item"
            :aria-label="collapseLabel"
            :aria-expanded="!compact"
            @click="emit('toggle-collapsed')"
          >
            <NIcon :size="18" aria-hidden="true">
              <component :is="compact ? ChevronForwardOutline : ChevronBackOutline" />
            </NIcon>
            <span class="sidebar-label">{{ collapseLabel }}</span>
          </button>
        </template>
        {{ collapseLabel }}
      </MTooltip>
    </div>
  </nav>
</template>

<style scoped>
.update-label { flex-shrink: 0; }
.update-indicator { margin-left: auto; display: flex; align-items: center; gap: 4px; }
.update-version { font-size: 9px; white-space: nowrap; }
.update-dot { width: 7px; height: 7px; border-radius: 50%; background: #22c55e; flex-shrink: 0; }
.update-dot.extension-update-dot { background: #f59e0b; }
.update-dot.extension-offline-dot { background: #ef4444; }
.compact .update-indicator { position: absolute; right: 5px; top: 5px; }
.sidebar {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 8px;
  gap: 16px;
  background: var(--sidebar-bg);
}
.sidebar-scopes {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}
.sidebar-bottom {
  flex-shrink: 0;
}
.sidebar-item {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 38px;
  position: relative;
  overflow: hidden;
  width: 100%;
  padding: 8px 10px;
  margin-bottom: 4px;
  border-radius: var(--radius-md);
  color: var(--m3-on-surface-variant);
  text-align: left;
  transition:
    padding var(--navigation-duration) var(--navigation-easing),
    gap var(--navigation-duration) var(--navigation-easing),
    background-color 180ms ease,
    color 180ms ease;
}
.sidebar-item :deep(.n-icon) {
  flex-shrink: 0;
}
.sidebar-label {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: clip visible;
  text-overflow: ellipsis;
  transition: opacity var(--navigation-duration) var(--navigation-easing);
}
.sidebar-item:hover {
  background: var(--sidebar-hover-bg);
}
.sidebar-item.active {
  background: var(--sidebar-active-bg);
  color: var(--m3-on-surface);
}
.sidebar-item:focus-visible {
  outline: 2px solid var(--m3-primary);
  outline-offset: -2px;
}
.sidebar-count-enter-active,
.sidebar-count-leave-active {
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}
.sidebar-count-enter-from,
.sidebar-count-leave-to {
  opacity: 0;
  scale: 0.92;
}
.compact .sidebar-item {
  padding-inline: calc((var(--sidebar-width) - 34px) / 2);
  gap: 0;
}
.compact .sidebar-label {
  opacity: 0;
}
.counts .sidebar-scopes .sidebar-label {
  padding-inline-end: 30px;
}
.sidebar :deep(.sidebar-count) {
  position: absolute;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);
  transition:
    scale var(--navigation-duration) var(--navigation-easing),
    top var(--navigation-duration) var(--navigation-easing),
    right var(--navigation-duration) var(--navigation-easing),
    transform var(--navigation-duration) var(--navigation-easing),
    opacity var(--navigation-duration) var(--navigation-easing),
    font-size var(--navigation-duration) var(--navigation-easing);
}
.compact :deep(.sidebar-count) {
  transform: translateY(0);
  top: 1px;
  right: 1px;
  min-width: 14px;
  max-width: 30px;
  overflow: hidden;
  padding: 0 3px;
  font-size: 9px;
  line-height: 13px;
}
@media (prefers-reduced-motion: reduce) {
  .sidebar-item,
  .sidebar :deep(.sidebar-count),
  .sidebar-label {
    transition-duration: 1ms;
  }
}
</style>
