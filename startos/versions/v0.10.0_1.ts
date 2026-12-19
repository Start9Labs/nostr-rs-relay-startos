import {
  getDataVersion,
  IMPOSSIBLE,
  overlaps,
  VersionInfo,
  VersionRange,
  YAML,
} from '@start9labs/start-sdk'
import { execFile } from 'child_process'
import { readdir, readFile } from 'fs/promises'
import { promisify } from 'util'
import { configToml } from '../fileModels/config.toml'
import { sdk } from '../sdk'

// The 0.9.0:1 development builds still wrote the database to main.
const legacyDataVersions = VersionRange.parse('<=0.9.0:0 || =0.9.0:1')

export const v_0_10_0_1 = VersionInfo.of({
  version: '0.10.0:1',
  releaseNotes: {
    en_US: 'Internal updates (start-sdk 2.0.x)',
    es_ES: 'Actualizaciones internas (start-sdk 2.0.x)',
    de_DE: 'Interne Aktualisierungen (start-sdk 2.0.x)',
    pl_PL: 'Aktualizacje wewnętrzne (start-sdk 2.0.x)',
    fr_FR: 'Mises à jour internes (start-sdk 2.0.x)',
  },
  migrations: {
    up: async ({ effects }) => {
      const dataVersion = await getDataVersion(effects)
      if (!dataVersion || overlaps(dataVersion, legacyDataVersions.not())) {
        return
      }

      const { main, db } = sdk.volumes

      // get old config.yaml
      const configYaml:
        | {
            'relay-type': {
              type: 'private' | 'public'
              pubkey_whitelist: string[]
              info: {}
              limits: {
                event_kind_blacklist: string[]
              }
            }
          }
        | undefined = await readFile(
        main.subpath('start9/config.yaml'),
        'utf-8',
      ).then(YAML.parse, (error: NodeJS.ErrnoException) => {
        if (error.code !== 'ENOENT') throw error
        return undefined
      })

      // 0.3.5 kept nostr.db and its -wal/-shm files at the top of main
      const dbFiles = (await readdir(main.path)).filter((entry) =>
        /^nostr\.db(?:-|$)/.test(entry),
      )
      if (dbFiles.length) {
        await promisify(execFile)('mv', [
          ...dbFiles.map((entry) => main.subpath(entry)),
          db.path,
        ])
      }

      if (configYaml) {
        const relayType = configYaml['relay-type']
        const old = relayType
          ? relayType.type === 'private'
            ? {
                authorization: {
                  pubkey_whitelist: relayType.pubkey_whitelist,
                },
              }
            : {
                info: relayType.info,
                limits: {
                  ...relayType.limits,
                  event_kind_blacklist:
                    relayType.limits?.event_kind_blacklist?.map(Number) ?? [],
                },
              }
          : {}

        await configToml.merge(effects, old)
      }
    },
    down: IMPOSSIBLE,
  },
})
