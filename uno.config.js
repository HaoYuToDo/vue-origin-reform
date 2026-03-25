import { presetIcons } from '@unocss/preset-icons'
import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [
    presetWind4({
      preflights: {
        reset: true // 开启内置的 CSS Reset，省掉外部引入
      }
    }),
    presetIcons()
  ]
})
