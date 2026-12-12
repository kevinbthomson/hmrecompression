import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: '1p13libn',
    dataset: 'production',
  },
  /**
   * Enable auto-updates for studios.
   * Learn more at https://www.sanity.io/docs/cli#auto-updates
   */
  deployment: {
    appId: 'd4s8wadadrs83ukmy15z04tg',
    autoUpdates: true,
  },
});
