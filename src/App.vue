<script setup>
import SiteFooter from "@/components/SiteFooter.vue";
import SiteHeader from "@/components/SiteHeader.vue";
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <main id="main" tabindex="-1">
      <RouterView />
    </main>
    <SiteFooter />
  </div>
</template>
