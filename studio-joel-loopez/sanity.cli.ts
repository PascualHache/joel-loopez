import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {projectId: 'cabiyw63', dataset: 'production'},
  deployment: {
    appId: 'dg5u4oy8g9bwbld8s8h5p25b',
    autoUpdates: true,
  },
})
