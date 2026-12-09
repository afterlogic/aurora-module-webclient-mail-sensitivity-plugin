<script setup lang="ts">
import { t } from '@/commons/i18n/i18n'

import type { MailMessageSensitivityContext } from '../composables/useMailMessageSensitivity'

defineProps<{
  sensitivity: MailMessageSensitivityContext
}>()
</script>

<template>
  <div
    v-if="sensitivity.visible.value && sensitivity.noticeKey.value"
    class="notice"
  >
    <span>{{ t(sensitivity.noticeKey.value) }}</span>
  </div>
</template>

<script lang="ts">
export default {
  name: 'MailMessageSensitivityControls',
}
</script>
