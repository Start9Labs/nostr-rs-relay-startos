import { sdk } from './sdk'

export const { createBackup, restoreInit } = sdk.setupBackups(
  async ({ effects }) =>
    sdk.Backups.ofVolumes('db', 'config').setOptions({
      exclude: ['/config.toml.unparseable-*'],
    }),
)
