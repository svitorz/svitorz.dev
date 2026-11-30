<script setup>
import { repos } from "@/data/repos.js";
</script>

<template>
  <div>
    <header class="page-hero">
      <p class="eyebrow"><span class="status-dot" aria-hidden="true"></span> projetos · GitHub</p>
      <h1 class="page-title">Projetos<em>.</em></h1>
      <p class="lead">Repositórios públicos que guardam o que estou estudando e construindo.</p>
      <div class="link-row"><RouterLink class="text-link" to="/">← voltar ao início</RouterLink></div>
    </header>

    <ul class="repo-grid">
      <li v-for="repo in repos" :key="repo.name">
        <article class="repo-card">
          <p v-if="repo.language" class="repo-lang"><span class="lang-dot" :style="{ backgroundColor: repo.language.color }" aria-hidden="true"></span>{{ repo.language.name }}</p>
          <h2 class="repo-name"><a :href="repo.url" target="_blank" rel="noreferrer">{{ repo.name }} <span aria-hidden="true">↗</span></a></h2>
          <p v-if="repo.description" class="repo-desc">{{ repo.description }}</p>
        </article>
      </li>
    </ul>
  </div>
</template>
