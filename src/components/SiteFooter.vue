<script setup>
import ExternalLink from "@/components/ExternalLink.vue";
import { useI18n } from "@/i18n/index.js";

const { t } = useI18n();
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="site-footer">
    <p>Vitor Souza, {{ currentYear }}</p>
    <p>{{ t.footer.offline }}</p>
    <p><ExternalLink href="https://github.com/svitorz/svitorz.github.io">{{ t.footer.source }}</ExternalLink></p>
  </footer>
</template>
