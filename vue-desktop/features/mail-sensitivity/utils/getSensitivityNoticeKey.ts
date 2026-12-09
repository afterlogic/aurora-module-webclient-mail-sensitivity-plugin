import {
  COMPOSE_SENSITIVITY,
  type ComposeSensitivity,
} from '@/features/mail-compose/config/sensitivity'

const SENSITIVITY_NOTICE_KEYS: Partial<Record<ComposeSensitivity, string>> = {
  [COMPOSE_SENSITIVITY.Confidential]:
    'MAILSENSITIVITYWEBCLIENTPLUGIN/INFO_CONFIDENTIAL',
  [COMPOSE_SENSITIVITY.Private]: 'MAILSENSITIVITYWEBCLIENTPLUGIN/INFO_PRIVATE',
  [COMPOSE_SENSITIVITY.Personal]: 'MAILSENSITIVITYWEBCLIENTPLUGIN/INFO_PERSONAL',
}

export function getSensitivityNoticeKey(
  sensitivity: ComposeSensitivity,
): string | null {
  return SENSITIVITY_NOTICE_KEYS[sensitivity] ?? null
}
