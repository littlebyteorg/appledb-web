import { defineClientConfig } from '@vuepress/client'
import Layout from './layouts/Layout.vue'

export default defineClientConfig({
  enhance({ router }) {
    const defaultScrollBehavior = router.options.scrollBehavior

    router.options.scrollBehavior = (to, from, savedPosition) => {
      if (to.path === from.path) {
        return false
      }

      if (defaultScrollBehavior) {
        return defaultScrollBehavior(to, from, savedPosition)
      }

      return savedPosition || { top: 0 }
    }

    router.addRoute({
      path: '/firmware/:osStr/:uniqueBuild',
      name: 'firmware',
      component: Layout
    })
    router.addRoute({
      path: '/device/identifier/:key',
      name: 'device/identifier',
      component: Layout
    })
    router.addRoute({
      path: '/device/:groupKey',
      name: 'device',
      component: Layout
    })
  },
})
