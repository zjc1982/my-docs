/* .vitepress/theme/index.ts */
/// <reference types="vitepress/client" />

import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { watch } from 'vue' // 需要引入 watch

// 进度条
import { NProgress } from 'nprogress-v2/dist/index.js'

// 样式
import 'nprogress-v2/dist/index.css' // 进度条样式
import 'virtual:group-icons.css' //代码组样式
import './style/index.css' //自定义样式

// 组件
import update from "./components/update.vue" // 更新时间
import ArticleMetadata from "./components/ArticleMetadata.vue" //字数阅读时间
import HomeUnderline from "./components/HomeUnderline.vue" // 首页下划线
import xgplayer from "./components/xgplayer.vue" //西瓜播放器
import Linkcard from "./components/Linkcard.vue" //链接卡片

import { inBrowser } from 'vitepress'

// 彩虹背景动画样式
let homePageStyle: HTMLStyleElement | undefined

export default {
  extends: DefaultTheme,
  
  // 彩虹背景动画样式
  enhanceApp({app , router }) {
    // 注册全局组件
    app.component('Update', update) // 更新
    app.component('ArticleMetadata', ArticleMetadata) //字数阅读时间
    app.component('HomeUnderline' , HomeUnderline) // 首页下划线
    app.component('xgplayer' , xgplayer) //西瓜播放器
    app.component('Linkcard' , Linkcard) //链接卡片
    
     // 切换路由进度条
    if (inBrowser) {
      NProgress.configure({ showSpinner: false })
      router.onBeforeRouteChange = () => {
        NProgress.start() // 开始进度条
      }
      router.onAfterRouteChange = () => {
         NProgress.done() // 停止进度条
       }
    }
    
    if (typeof window !== 'undefined') {
      watch(
        () => router.route.data.relativePath,
        () => updateHomePageStyle(location.pathname === '/'),
        { immediate: true },
      )
    }
    
  }
  
} satisfies Theme

// 彩虹背景动画样式
function updateHomePageStyle(value: boolean) {
  if (value) {
    if (homePageStyle) return

    homePageStyle = document.createElement('style')
    homePageStyle.innerHTML = `
    :root {
      animation: rainbow 12s linear infinite;
    }`
    document.body.appendChild(homePageStyle)
  } else {
    if (!homePageStyle) return

    homePageStyle.remove()
    homePageStyle = undefined
  }
}

