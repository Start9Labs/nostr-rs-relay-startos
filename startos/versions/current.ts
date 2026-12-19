import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.10.0:11',
  releaseNotes: {
    en_US:
      "Updating from a StartOS 0.3.5 version of Nostr RS Relay keeps the relay's stored events.",
    es_ES:
      'Al actualizar desde una versión de Nostr RS Relay para StartOS 0.3.5 se conservan los eventos almacenados del relay.',
    de_DE:
      'Beim Update von einer Nostr-RS-Relay-Version für StartOS 0.3.5 bleiben die gespeicherten Events des Relays erhalten.',
    pl_PL:
      'Aktualizacja z wersji Nostr RS Relay dla StartOS 0.3.5 zachowuje zapisane zdarzenia relaya.',
    fr_FR:
      'La mise à jour depuis une version de Nostr RS Relay pour StartOS 0.3.5 conserve les événements stockés du relay.',
  },
  migrations: {},
})
