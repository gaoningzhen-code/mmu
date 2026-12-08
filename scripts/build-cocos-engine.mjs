import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
await build({entryPoints:['engine/index.ts'],bundle:true,format:'esm',target:'es2020',outfile:'game/MMU-Douyin/assets/Scripts/Rules.ts',banner:{js:'// @ts-nocheck\n// Generated from engine/ and data/. Run node scripts/build-cocos-engine.mjs to refresh.'}});
