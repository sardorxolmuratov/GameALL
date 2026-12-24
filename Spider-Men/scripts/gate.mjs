import {build} from 'vite';
await build({configFile:false,build:{outDir:'../docs/gate',emptyOutDir:true,lib:{entry:'account/gate.jsx',formats:['es'],fileName:()=> 'gate.js'},minify:true},define:{'process.env.NODE_ENV':'"production"'}});
