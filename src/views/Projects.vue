<script setup>
import ExternalLink from "@/components/ExternalLink.vue";
import RepoList from "@/components/RepoList.vue";
import { repos } from "@/data/repos.js";
import { useI18n } from "@/i18n/index.js";

const { t } = useI18n();
</script>

<template>
  <div class="subpage">
    <header class="page-hero">
      <h1 class="page-title">{{ t.projects.title }}</h1>
      <p class="lead">{{ t.projects.intro }}</p>
      <p><ExternalLink class="text-link" href="https://github.com/svitorz?tab=repositories">github.com/svitorz</ExternalLink></p>
    </header>

    <RepoList :repos="repos" :heading-level="2" />
  </div>
</template>
