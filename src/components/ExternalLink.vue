<script setup>
import { useI18n } from "@/i18n/index.js";

defineProps({ href: { type: String, required: true } });

const { t } = useI18n();
</script>

<template>
  <a :href="href" target="_blank" rel="noreferrer"><slot /><span class="external-mark" aria-hidden="true">↗</span><span class="sr-only">{{ t.a11y.external }}</span></a>
</template>
