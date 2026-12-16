<template>
  <div>
    <a class="skip-link" href="#main">Перейти к основному содержанию</a>
    <LayoutSiteHeader />
    <main id="main">
      <slot />
    </main>
    <div class="spacer frame">
      <div class="spacer__inner frame__inner" />
    </div>
    <LayoutSiteFooter />
  </div>
</template>