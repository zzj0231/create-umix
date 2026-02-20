import fs from 'node:fs'
import path from 'node:path'
import { downloadTemplate } from 'giget'
import type { Template } from './templates.js'

export interface ScaffoldOptions {
  projectName: string
  description: string
  author: string
  targetDir: string
  template: Template
}

/** 从 GitHub 拉取模板到目标目录 */
export async function cloneTemplate(options: ScaffoldOptions) {
  const { template, targetDir } = options
  const source = `github:${template.repo}${template.branch ? `#${template.branch}` : ''}`

  await downloadTemplate(source, {
    dir: targetDir,
    forceClean: true,
  })
}

/** 将模板 package.json 中的占位字段替换为用户输入 */
export function applyPackageJson(options: ScaffoldOptions) {
  const pkgPath = path.join(options.targetDir, 'package.json')

  if (!fs.existsSync(pkgPath)) return

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'))

  pkg.name = options.projectName
  pkg.description = options.description || ''
  pkg.author = options.author || ''

  // 用户自己的项目不需要 private
  delete pkg.private

  fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`)
}
