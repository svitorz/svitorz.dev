<script setup>
import { onMounted, ref } from "vue";

const currentYear = new Date().getFullYear();
const isDark = ref(false);

const setTheme = (dark) => {
  isDark.value = dark;
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
};

const toggleTheme = () => setTheme(!isDark.value);

onMounted(() => {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(savedTheme ? savedTheme === "dark" : prefersDark);
});
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <RouterLink class="wordmark" to="/" aria-label="Vitor Souza — início"><span class="wordmark-mark" aria-hidden="true">vs<span class="cursor">_</span></span><span>Vitor Souza</span></RouterLink>
      <nav aria-label="Navegação principal">
        <RouterLink class="nav-hide-mobile" to="/#about">About</RouterLink>
        <RouterLink class="nav-hide-mobile" to="/#work">Work</RouterLink>
        <RouterLink to="/projects">Projects</RouterLink>
        <RouterLink to="/writing">Writing</RouterLink>
        <a class="nav-external" href="https://github.com/svitorz" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        <button class="theme-toggle" type="button" :aria-label="isDark ? 'Ativar modo claro' : 'Ativar modo escuro'" @click="toggleTheme"><span aria-hidden="true">{{ isDark ? '☼' : '◐' }}</span></button>
      </nav>
    </header>

    <main id="top">
      <RouterView />
    </main>

    <footer class="site-footer"><span>Vitor Souza</span><address><a href="https://github.com/svitorz" target="_blank" rel="noreferrer">GitHub</a><a href="https://dev.to/svitorz" target="_blank" rel="noreferrer">DEV.to</a></address><span>© {{ currentYear }}</span></footer>
  </div>
</template>
