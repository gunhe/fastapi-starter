import DefaultTheme from 'vitepress/theme'
import ApiTester from './components/ApiTester.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ApiTester', ApiTester)
  }
}
