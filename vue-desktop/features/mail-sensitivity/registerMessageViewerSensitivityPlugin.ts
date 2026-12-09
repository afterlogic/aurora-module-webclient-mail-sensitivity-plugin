import { registerMessageViewerPaneController } from '@/features/mail/registerMessageViewerController'

import MessageViewerSensitivityPaneController from './components/MessageViewerSensitivityPaneController.vue'

export function registerMailSensitivityMessageViewerPlugin(): void {
  registerMessageViewerPaneController(
    'MailSensitivity',
    'BeforeMessageHeaders',
    MessageViewerSensitivityPaneController,
  )
}
