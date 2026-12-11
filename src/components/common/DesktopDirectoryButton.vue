<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { desktopDir } from '@tauri-apps/api/path'
import { NButton, NIcon } from 'naive-ui'
import { DesktopOutline } from '@vicons/ionicons5'
import { logger } from '@shared/logger'

const emit = defineEmits<{ select: [dir: string] }>()
const directory = ref('')

onMounted(async () => {
  try {
    directory.value = await desktopDir()
  } catch (error) {
    logger.debug('DesktopDirectoryButton', error)
  }
})

function selectDesktop() {
  if (directory.value) emit('select', directory.value)
}
</script>

<template>
  <NButton :title="directory" :aria-label="directory" :disabled="!directory" @click="selectDesktop">
    <template #icon>
      <NIcon><DesktopOutline /></NIcon>
    </template>
  </NButton>
</template>
