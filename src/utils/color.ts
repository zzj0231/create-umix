import { bold, cyan, dim, green, red, yellow } from 'kolorist'

export { bold, cyan, dim, green, red, yellow }

export const title = (text: string) => bold(cyan(text))
export const success = (text: string) => green(`✔ ${text}`)
export const failure = (text: string) => red(`✖ ${text}`)
export const warn = (text: string) => yellow(`⚠ ${text}`)
export const hint = (text: string) => dim(text)
