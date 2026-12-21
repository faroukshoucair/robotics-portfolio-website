import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

// Finds the tab icon in public/, whichever of these types it is. The ?v= part
// changes with the file, so browsers fetch a new icon instead of a saved one.
const types = { svg: 'image/svg+xml', png: 'image/png', ico: 'image/x-icon' };
const found = Object.entries(types).find(([ext]) => existsSync(`public/favicon.${ext}`));

export const favicon = found && {
  type: found[1],
  path: `favicon.${found[0]}?v=${createHash('sha256').update(readFileSync(`public/favicon.${found[0]}`)).digest('hex').slice(0, 8)}`,
};
