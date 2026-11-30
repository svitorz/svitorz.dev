<script setup>
import ExternalLink from "@/components/ExternalLink.vue";
import { useFormatDate } from "@/composables/useFormatDate.js";
import { useI18n } from "@/i18n/index.js";

defineProps({
  articles: { type: Array, required: true },
  headingLevel: { type: Number, default: 3 },
});

const { t, locale } = useI18n();
const formatDate = useFormatDate(locale);
</script>

<template>
  <ol class="article-list">
    <li v-for="article in articles" :key="article.url" class="article">
      <component :is="`h${headingLevel}`" class="article-title" lang="pt-BR">
        <ExternalLink :href="article.url" hreflang="pt-BR">{{ article.title }}</ExternalLink>
      </component>
      <p class="article-meta">
        <time :datetime="article.publishedAt">{{ formatDate(article.publishedAt) }}</time>, {{ t.writing.minutes(article.readingTime) }}
      </p>
    </li>
  </ol>
</template>
