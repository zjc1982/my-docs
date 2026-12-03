import type { DefaultTheme } from "vitepress";

export const nav: DefaultTheme.Config["nav"] = [
  { text: '首页', link: '/' },
  {
    text: '🍉指南',
    items: [
      {
        // 分组标题1
        text: '介绍',
        items: [
          { text: '前言', link: '/fe/preface' },
        ],
      },
      {
        // 分组标题2
        text: '基础配置',
        items: [
          { text: '快速上手', link: '/fe/getting-started' },
          { text: '配置', link: '/fe/configuration' },
          { text: '页面', link: '/fe/page' },
          { text: 'Frontmatter', link: '/fe/frontmatter' },
        ],
      },
      {
        // 分组标题3
        text: '进阶玩法',
        items: [
          { text: 'Markdown', link: 'fe/markdown-examples' },
          { text: '样式美化', link: 'fe/style' },
          { text: '组件', link: 'fe/components' },
          { text: '插件', link: 'fe/plugin' },
          { text: '更新及卸载', link: 'fe/update' },
        ],
      },
    ],
  },
];
