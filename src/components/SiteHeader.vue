<script setup>
import { onMounted, ref } from "vue";
import { useI18n } from "@/i18n/index.js";

const { t, to, otherLocale, switchPath } = useI18n();

const navLinks = [
  { key: "about", hash: "#about" },
  { key: "work", hash: "#work" },
  { key: "projects", path: "/projects" },
  { key: "writing", path: "/writing" },
  { key: "contact", hash: "#contact" },
];

// O tema inicial já foi aplicado por um script no <head> (index.html).
const isDark = ref(false);

onMounted(() => {
  isDark.value = document.documentElement.classList.contains("dark");
});

const toggleTheme = () => {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle("dark", isDark.value);
  localStorage.setItem("theme", isDark.value ? "dark" : "light");
};
</script>

<template>
  <header class="site-header">
    <a class="skip-link" href="#main">{{ t.a11y.skip }}</a>

    <RouterLink class="wordmark" :to="to('/')" :aria-label="t.a11y.home">
      <span class="wordmark-mark" aria-hidden="true">vs<span class="cursor">_</span></span>
      <span aria-hidden="true">Vitor Souza</span>
    </RouterLink>

    <nav class="site-nav" :aria-label="t.a11y.nav">
      <ul>
        <li v-for="link in navLinks" :key="link.key">
          <!-- Âncoras da home não marcam aria-current: o vue-router ignora o hash ao comparar rotas. -->
          <RouterLink v-if="link.hash" v-slot="{ href, navigate }" :to="to('/', link.hash)" custom>
            <a :href="href" @click="navigate">{{ t.nav[link.key] }}</a>
          </RouterLink>
          <RouterLink v-else :to="to(link.path)">{{ t.nav[link.key] }}</RouterLink>
        </li>
      </ul>
    </nav>

    <div class="header-tools">
      <RouterLink class="lang-switch" :to="switchPath" :hreflang="otherLocale === 'pt' ? 'pt-BR' : 'en'" :aria-label="t.a11y.switchLang">{{ t.langShort }}</RouterLink>
      <button class="theme-toggle" type="button" :aria-pressed="isDark" :aria-label="t.a11y.darkTheme" @click="toggleTheme">
        <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M10 2.75a7.25 7.25 0 0 1 0 14.5Z" fill="currentColor" /></svg>
      </button>
    </div>
  </header>
</template>
