import type { DefaultTheme } from "vitepress";

export const sidebar: DefaultTheme.Config["sidebar"] = {
  "/fe/": [  // 改成 "/" 全站匹配  指定文件夹改成 "/文件夹名/"
    {
      //分组标题1
      text: '介绍',
      collapsed: false,
      items: [
        { text: '前言', link: '/fe/preface' },
      ]
    },
    {
      //分组标题2
      text: '基础配置',
      collapsed: false,
      items: [
        { text: '快速上手', link: '/fe/getting-started' },
        { text: '配置', link: '/fe/configuration' },
        { text: '页面', link: '/fe/page' },
        { text: 'Frontmatter', link: '/fe/frontmatter' },
      ]
    },
    {
      //分组标题1
      text: '进阶玩法',
      collapsed: false,
      items: [
        { text: 'Markdown', link: '/fe/markdown-examples' },
        { text: '样式美化', link: '/fe/style' },
        { text: '组件', link: '/fe/components' },
        { text: '插件', link: '/fe/plugin' },
        { text: '更新及卸载', link: '/fe/update' },
      ],
    },
  ],
};
