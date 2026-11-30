<script setup>
import ArticleList from "@/components/ArticleList.vue";
import ExternalLink from "@/components/ExternalLink.vue";
import { articles } from "@/data/articles.js";
import { useI18n } from "@/i18n/index.js";

const { t } = useI18n();
</script>

<template>
  <div class="subpage">
    <header class="page-hero">
      <h1 class="page-title">{{ t.writing.title }}</h1>
      <p class="lead">{{ t.writing.intro }}</p>
      <p v-if="t.writing.languageNote" class="note">{{ t.writing.languageNote }}</p>
      <p><ExternalLink class="text-link" href="https://dev.to/svitorz">{{ t.writing.profile }}</ExternalLink></p>
    </header>

    <ArticleList :articles="articles" :heading-level="2" />
  </div>
</template>
