export interface Template {
  /** 模板唯一标识，用于 CLI 选项值 */
  name: string;
  /** 展示给用户的名称 */
  display: string;
  /** GitHub 仓库路径，格式 owner/repo */
  repo: string;
  /** 分支，默认 main */
  branch?: string;
  /** 简短描述 */
  description: string;
}

/**
 * 注册表：所有可用模板
 * 新增模板只需在此数组追加一项，CLI 会自动展示在选项中
 */
export const templates: Template[] = [
  {
    name: "default",
    display: "Default",
    // TODO: 替换为你的 GitHub 用户名
    repo: "https://github.com/zzj0231/umi-cla",
    branch: "main",
    description: "Umi Max + Ant Design Pro，开箱即用企业级模板",
  },
  // 示例：未来可以在此添加更多模板
  // {
  //   name: 'mobile',
  //   display: 'Mobile',
  //   repo: 'YOUR_GITHUB_USERNAME/cla-umi-mobile',
  //   branch: 'main',
  //   description: '移动端适配版本',
  // },
];
