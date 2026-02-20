import { execa } from 'execa'

export type PackageManager = 'pnpm' | 'yarn' | 'npm' | 'bun'

/** 从 npm_config_user_agent 推断当前使用的包管理器 */
export function detectPackageManager(): PackageManager {
  const agent = process.env.npm_config_user_agent ?? ''
  if (agent.startsWith('pnpm')) return 'pnpm'
  if (agent.startsWith('yarn')) return 'yarn'
  if (agent.startsWith('bun')) return 'bun'
  return 'npm'
}

/** 在指定目录下安装依赖 */
export async function installDependencies(cwd: string, pm: PackageManager) {
  await execa(pm, ['install'], { cwd, stdio: 'inherit' })
}
