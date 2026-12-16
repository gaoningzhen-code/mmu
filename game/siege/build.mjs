import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const dir=fileURLToPath(new URL('.',import.meta.url))
const js=await build({entryPoints:[dir+'ui.js'],bundle:true,minify:true,write:false})
let html=readFileSync(dir+'index.html','utf8').replace('<script type="module" src="./ui.js"></script>',()=>'<script>'+js.outputFiles[0].text+'</script>')
for(const img of ['fort.jpg','relics.jpg','cards.jpg','heroes.png'])html=html.replaceAll(img,'data:image/'+(img.endsWith('.png')?'png':'jpeg')+';base64,'+readFileSync(dir+img).toString('base64'))
writeFileSync(process.argv[2]||'siege.html',html)
