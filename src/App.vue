<template>
  <div class="mt-20 flex flex-col items-center justify-center gap-6">
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div
      class="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm text-emerald-600"
    >
      <span class="i-ant-design-check-circle-filled text-lg" />
      <span>UnoCSS Icons 已生效</span>
    </div>

    <div class="w-[360px] rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div class="flex items-center gap-2 text-lg font-semibold text-slate-800">
        <span class="i-ant-design-appstore-filled text-xl text-sky-500" />
        <span>Ant Design Icons 示例</span>
      </div>
      <p class="mt-3 text-sm leading-6 text-slate-500">
        通过 UnoCSS Icons 启用后，直接使用 i-ant-design-图标名 形式的 class 即可渲染图标。
      </p>
      <div class="mt-5 flex items-center justify-between text-sm text-slate-700">
        <div class="flex flex-col items-center gap-2">
          <span class="i-ant-design-home-filled text-2xl text-orange-500" />
          <span>首页</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <span class="i-ant-design-setting-filled text-2xl text-violet-500" />
          <span>设置</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <span class="i-ant-design-heart-filled text-2xl text-rose-500" />
          <span>收藏</span>
        </div>
      </div>
    </div>
  </div>
</template>
