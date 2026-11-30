<script setup>
import { articles } from "@/data/articles.js";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

// Datas ISO sem hora são lidas como UTC; forçar o horário local evita "um dia antes".
const formatDate = (iso) => dateFormatter.format(new Date(`${iso}T00:00:00`));
</script>

<template>
  <div>
    <header class="page-hero">
      <p class="eyebrow"><span class="status-dot" aria-hidden="true"></span> textos · DEV Community</p>
      <h1 class="page-title">Textos<em>.</em></h1>
      <p class="lead">Artigos sobre desenvolvimento, tecnologia e as perguntas que aparecem enquanto um software é construído.</p>
      <div class="link-row">
        <RouterLink class="text-link" to="/">← voltar ao início</RouterLink>
        <a class="text-link" href="https://dev.to/svitorz" target="_blank" rel="noreferrer">Perfil no DEV <span aria-hidden="true">↗</span></a>
      </div>
    </header>

    <ol class="article-list">
      <li v-for="article in articles" :key="article.url" class="article-item">
        <time class="article-meta" :datetime="article.publishedAt">{{ formatDate(article.publishedAt) }} · {{ article.readingTime }} min</time>
        <a class="article-title" :href="article.url" target="_blank" rel="noreferrer">{{ article.title }} <span aria-hidden="true">↗</span></a>
      </li>
    </ol>
  </div>
</template>
