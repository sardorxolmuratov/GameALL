import {build} from 'vite'
process.env.ACCOUNT_ONLY='1'
await build({mode:'production'})
