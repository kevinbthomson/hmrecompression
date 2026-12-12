import { defineConfig } from 'sanity';
import { visionTool } from '@sanity/vision';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './src/schemaTypes';

export default defineConfig({
  name: 'hmrecompression',
  title: 'HM Recompression',
  projectId: '1p13libn',
  dataset: 'production',
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
