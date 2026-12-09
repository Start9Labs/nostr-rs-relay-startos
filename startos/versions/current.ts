import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.10.0:9',
  releaseNotes: {
    en_US:
      'Stopping Nostr RS Relay no longer waits on a health check that is still running.',
    es_ES:
      'Detener Nostr RS Relay ya no espera a que termine una comprobación de estado en curso.',
    de_DE:
      'Das Stoppen von Nostr RS Relay wartet nicht mehr auf eine noch laufende Zustandsprüfung.',
    pl_PL:
      'Zatrzymanie Nostr RS Relay nie czeka już na trwające sprawdzenie stanu.',
    fr_FR:
      "L'arrêt de Nostr RS Relay n'attend plus la fin d'une vérification d'état en cours.",
  },
  migrations: {},
})
