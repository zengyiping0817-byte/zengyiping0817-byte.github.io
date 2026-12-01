import { defineConfig } from 'vitepress'

const noteLink = (fileNameWithoutExt: string) =>
    `/notes/${encodeURI(fileNameWithoutExt)}`

export default defineConfig({
    title: "不斜 | DevLog & Portfolio",
    description: "软件工程 · 机器人算法与系统架构 · 技术笔记与项目归档",
    lang: 'zh-CN',
    cleanUrls: true,
    lastUpdated: true,

    themeConfig: {
        nav: [
            { text: '首页 / 关于我', link: '/' },
            { text: '技术笔记', link: noteLink('C++开发宝典') },
            { text: 'GitHub', link: 'https://github.com/zengyiping0817-byte' }
        ],

        sidebar: {
            '/notes/': [
                {
                    text: '基础与框架宝典',
                    items: [
                        { text: 'C++开发宝典', link: noteLink('C++开发宝典') },
                        { text: 'ROS2开发宝典', link: noteLink('ROS2开发宝典') },
                        { text: '鱼香ROS2-Nav2框架文档', link: noteLink('鱼香ROS2-Nav2框架文档') }
                    ]
                },
                {
                    text: '导航与仿真调参',
                    items: [
                        { text: 'Nav2 导航框架实操与调参指南', link: noteLink('Nav2 导航框架实操与调参指南') },
                        { text: 'RM导航组仿真到实车调车知识补充', link: noteLink('RM导航组仿真到实车调车知识补充') },
                        { text: 'vanguard_2027_tree_explain', link: noteLink('vanguard_2027_tree_explain') },
                        { text: '导航启动标准程序', link: noteLink('导航启动标准程序') }
                    ]
                },
                {
                    text: '哨兵导航专项手册',
                    items: [
                        {
                            text: '哨兵导航完全手册（跑通+移植+调参）',
                            link: noteLink('哨兵导航完全手册（跑通+移植+调参）')
                        },
                        {
                            text: '哨兵机器人算法导航全流程调车指南',
                            link: noteLink('哨兵机器人算法导航全流程调车指南')
                        }
                    ]
                }
            ]
        },

        search: {
            provider: 'local'
        },

        socialLinks: [
            { icon: 'github', link: 'https://github.com/zengyiping0817-byte' }
        ],

        outline: {
            label: '本页目录',
            level: [2, 3]
        },

        docFooter: {
            prev: '上一篇',
            next: '下一篇'
        },

        footer: {
            message: 'Built with VitePress & Deployed on GitHub Pages',
            copyright: 'Copyright © 2026 不斜'
        }
    }
})