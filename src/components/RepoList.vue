<script setup>
import ExternalLink from "@/components/ExternalLink.vue";
import { useI18n } from "@/i18n/index.js";

defineProps({
  repos: { type: Array, required: true },
  headingLevel: { type: Number, default: 3 },
});

const { locale } = useI18n();
</script>

<template>
  <ul class="repo-list">
    <li v-for="repo in repos" :key="repo.name" class="repo">
      <component :is="`h${headingLevel}`" class="repo-name">
        <ExternalLink :href="repo.url">{{ repo.name }}</ExternalLink>
      </component>
      <p class="repo-desc">{{ repo.description[locale] }}</p>
      <p class="repo-stack"><span class="sr-only">Stack: </span>{{ repo.stack.join(", ") }}</p>
    </li>
  </ul>
</template>
