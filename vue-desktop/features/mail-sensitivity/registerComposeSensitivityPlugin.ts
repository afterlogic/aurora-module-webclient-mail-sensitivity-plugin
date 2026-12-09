import { normalizeSensitivity } from '@/features/mail-compose/config/sensitivity'
import { getComposeActiveBridge } from '@/features/mail-compose/utils/composeActiveBridge'
import { registerComposeToolbarController } from '@/features/mail-compose/utils/composePluginRegistry'

export function registerMailSensitivityComposePlugin(): void {
  registerComposeToolbarController({
    id: 'MailSensitivity',
    doAfterPopulatingMessage: (params) => {
      const form = getComposeActiveBridge()?.getForm()

      if (!form) {
        return
      }

      form.state.selectedSensitivity = normalizeSensitivity(params.sensitivity)
    },
    doAfterPreparingMainTabParameters: (params) => {
      const form = getComposeActiveBridge()?.getForm()

      if (!form) {
        return
      }

      params.Sensitivity = form.state.selectedSensitivity
    },
    doAfterApplyingMainTabParameters: (params) => {
      const form = getComposeActiveBridge()?.getForm()

      if (!form || params.Sensitivity == null) {
        return
      }

      form.state.selectedSensitivity = normalizeSensitivity(params.Sensitivity)
    },
  })
}
