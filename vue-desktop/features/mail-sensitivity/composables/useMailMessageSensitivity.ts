import { computed, type ComputedRef } from 'vue'

import { useSettingsStore } from '@/commons/store'
import {
  COMPOSE_SENSITIVITY,
  normalizeSensitivity,
} from '@/features/mail-compose/config/sensitivity'
import type { MailMessageFull } from '@/features/mail/utils/mailMessageFull'

import { getSensitivityNoticeKey } from '../utils/getSensitivityNoticeKey'

interface MailMessageSensitivityOptions {
  message: ComputedRef<MailMessageFull | null>
}

export function useMailMessageSensitivity(options: MailMessageSensitivityOptions) {
  const settingsStore = useSettingsStore()

  const isEnabled = computed(
    () => settingsStore.mailSensitivityModuleSettings.isAvailable,
  )

  const sensitivity = computed(() => {
    const value = options.message.value?.sensitivity

    if (value == null) {
      return COMPOSE_SENSITIVITY.Nothing
    }

    return normalizeSensitivity(value)
  })

  const noticeKey = computed(() => getSensitivityNoticeKey(sensitivity.value))

  const visible = computed(
    () =>
      isEnabled.value &&
      sensitivity.value !== COMPOSE_SENSITIVITY.Nothing &&
      noticeKey.value != null,
  )

  return {
    isEnabled,
    visible,
    noticeKey,
  }
}

export type MailMessageSensitivityContext = ReturnType<
  typeof useMailMessageSensitivity
>
