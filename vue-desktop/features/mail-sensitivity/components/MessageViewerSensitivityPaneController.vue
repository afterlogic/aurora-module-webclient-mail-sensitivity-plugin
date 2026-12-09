<script setup lang="ts">
import MailMessageSensitivityControls from './MailMessageSensitivityControls.vue'
import { useMailMessageViewerContext } from '@/features/mail/composables/useMailMessageViewerContext'

const viewer = useMailMessageViewerContext()
</script>

<template>
  <MailMessageSensitivityControls
    v-if="viewer.sensitivity.isEnabled.value"
    :sensitivity="viewer.sensitivity"
  />
</template>

<script lang="ts">
export default {
  name: 'MessageViewerSensitivityPaneController',
}
</script>
