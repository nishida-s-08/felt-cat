// 共有カードの組み合わせ
import { cat, cardId } from './src/choose.js'
export const P = ['solid', 'tabby', 'tabbywhite', 'tuxedo', 'calico', 'tortie', 'point', 'patches'], C = ['black', 'grey', 'blue', 'silver', 'white', 'cream', 'orange', 'brown']
const eye = { black: 'green', grey: 'amber', blue: 'copper', silver: 'green', white: 'blue', cream: 'copper', orange: 'green', brown: 'amber' }, wall = { black: '#d8c08a', grey: '#d9a9a0', blue: '#d9a9a0', silver: '#a9bccb', white: '#a9bccb', cream: '#a9bccb', orange: '#b9c4b4', brown: '#b9c4b4' }
export const list = []; for (const fur of ['short', 'long']) for (const pattern of P) for (const coat of ['calico', 'tortie'].includes(pattern) ? ['orange'] : C) { const s = { pattern, coat, fur, ears: 'up', eyes: pattern === 'point' ? 'blue' : eye[coat], collar: 'none' }; list.push({ id: cardId(s), pattern, coat, fur, o: { ...cat(s), wall: wall[coat] } }) }
