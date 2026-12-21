// Gera o build do frontend (part2/phonebook) e copia para ./dist,
// que o express serve como arquivos estaticos.
const { execSync } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')

const frontend = path.resolve(__dirname, '..', '..', '..', 'part2', 'phonebook')
const destino = path.resolve(__dirname, '..', 'dist')

execSync('npm install', { cwd: frontend, stdio: 'inherit' })
execSync('npm run build', { cwd: frontend, stdio: 'inherit' })

fs.rmSync(destino, { recursive: true, force: true })
fs.cpSync(path.join(frontend, 'dist'), destino, { recursive: true })
console.log(`Frontend copiado para ${destino}`)
