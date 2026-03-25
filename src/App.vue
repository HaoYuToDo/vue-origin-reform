<script setup>
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div class="flex items-center gap-2 text-sm text-red-600">UnoCSS 已生效</div>

    <h1>标题 H1</h1>
    <p>这是一段普通文本</p>
    <ul>
      <li>列表项 1</li>
      <li>列表项 2</li>
    </ul>
    <button>按钮</button>
    <input placeholder="输入框" />
    <img src="https://via.placeholder.com/200x80" alt="demo" />
  </header>

  <main>
    <TheWelcome />
  </main>
</template>
