import fs from 'node:fs'
import path from 'node:path'
import * as p from '@clack/prompts'
import { bold, cyan, dim, green } from 'kolorist'
import { templates } from './templates.js'
import { applyPackageJson, cloneTemplate } from './scaffold.js'
import { detectPackageManager, installDependencies } from './utils/exec.js'
import type { PackageManager } from './utils/exec.js'

async function main() {
  const argv = process.argv.slice(2)
  const argProjectName = argv[0]

  console.log()
  p.intro(`${bold(cyan(' create-umix '))} ${dim('企业级 Umi Max 项目脚手架')}`)

  const result = await p.group(
    {
      projectName: () =>
        p.text({
          message: '项目名称',
          initialValue: argProjectName || 'my-umix-app',
          validate(value) {
            if (!value.trim())
              return '项目名称不能为空'
            if (fs.existsSync(path.resolve(process.cwd(), value)))
              return `目录 "${value}" 已存在，请换一个名称`
          },
        }),

      description: () =>
        p.text({
          message: '项目描述',
          placeholder: '（可选）一个企业级中后台项目',
        }),

      author: () =>
        p.text({
          message: '作者',
          placeholder: '（可选）your-name',
        }),

      template: () =>
        p.select({
          message: '选择模板',
          options: templates.map(t => ({
            value: t.name,
            label: t.display,
            hint: t.description,
          })),
        }),

      packageManager: () =>
        p.select<PackageManager>({
          message: '包管理器',
          initialValue: detectPackageManager(),
          options: [
            { value: 'pnpm', label: 'pnpm', hint: '推荐' },
            { value: 'npm', label: 'npm' },
            { value: 'yarn', label: 'yarn' },
            { value: 'bun', label: 'bun' },
          ],
        }),

      install: () =>
        p.confirm({
          message: '安装依赖？',
          initialValue: true,
        }),
    },
    {
      onCancel() {
        p.cancel('操作已取消')
        process.exit(0)
      },
    },
  )

  const selectedTemplate = templates.find(t => t.name === result.template)!
  const targetDir = path.resolve(process.cwd(), result.projectName)
  const pm = result.packageManager as PackageManager

  const spinner = p.spinner()

  // 1. 拉取模板
  spinner.start('正在拉取模板...')
  await cloneTemplate({
    projectName: result.projectName,
    description: result.description ?? '',
    author: result.author ?? '',
    targetDir,
    template: selectedTemplate,
  })
  spinner.stop('模板拉取完成')

  // 2. 写入项目信息
  applyPackageJson({
    projectName: result.projectName,
    description: result.description ?? '',
    author: result.author ?? '',
    targetDir,
    template: selectedTemplate,
  })

  // 3. 安装依赖
  if (result.install) {
    spinner.start(`正在安装依赖 (${pm})...`)
    await installDependencies(targetDir, pm)
    spinner.stop('依赖安装完成')
  }

  // 4. 完成提示
  const cdCmd = `cd ${result.projectName}`
  const installCmd = result.install ? '' : `  ${pm} install\n`
  const devCmd = `  ${pm} dev`

  p.outro(
    `${green('项目创建成功！')}\n\n`
    + `  ${dim('进入目录：')} ${cdCmd}\n`
    + installCmd
    + `  ${dim('启动开发：')} ${devCmd}\n`,
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
