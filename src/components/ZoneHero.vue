<script setup>
import { computed } from "vue";
import { email } from "@/data/contact.js";
import { useI18n } from "@/i18n/index.js";

const { t, to } = useI18n();

// Cada linha imita um registro da resposta do `dig`. A coluna de valor é o
// conteúdo legível; dono, classe e tipo são só estrutura visual.
const records = computed(() => [
  { owner: "svitorz.dev.", type: "TXT", key: "txt", text: `“${t.value.hero.txt}”` },
  { owner: "svitorz.dev.", type: "LOC", key: "loc", text: t.value.hero.loc },
  { owner: "work", type: "CNAME", key: "work", text: t.value.hero.work, to: to("/", "#work") },
  { owner: "community", type: "CNAME", key: "community", text: t.value.hero.community, to: to("/", "#community") },
  { owner: "study", type: "CNAME", key: "study", text: t.value.hero.study, to: to("/", "#education") },
  { owner: "svitorz.dev.", type: "MX", key: "mail", text: email, href: `mailto:${email}` },
]);
</script>

<template>
  <section class="zone" aria-labelledby="intro-title">
    <p class="zone-line zone-query" aria-hidden="true" style="--i: 0"><span class="zone-prompt">$</span> dig svitorz.dev ANY</p>
    <p class="zone-line zone-comment" aria-hidden="true" style="--i: 1">;; ANSWER SECTION:</p>

    <div class="zone-record zone-record--a" style="--i: 2">
      <span class="rr-owner" aria-hidden="true">svitorz.dev.</span>
      <span class="rr-class" aria-hidden="true">IN</span>
      <span class="rr-type" data-type="A" aria-hidden="true">A</span>
      <h1 id="intro-title" class="zone-name">Vitor Souza</h1>
    </div>

    <dl class="zone-records">
      <div v-for="(record, index) in records" :key="record.key" class="zone-record" :style="{ '--i': index + 3 }">
        <dt>
          <span class="rr-owner" aria-hidden="true">{{ record.owner }}</span>
          <span class="rr-class" aria-hidden="true">IN</span>
          <span class="rr-type" :data-type="record.type" aria-hidden="true">{{ record.type }}</span>
          <span class="sr-only">{{ t.hero.labels[record.key] }}</span>
        </dt>
        <dd class="rr-value" :class="`rr-value--${record.key}`">
          <RouterLink v-if="record.to" :to="record.to">{{ record.text }}</RouterLink>
          <a v-else-if="record.href" :href="record.href">{{ record.text }}</a>
          <template v-else>{{ record.text }}</template>
        </dd>
      </div>
    </dl>

    <p class="zone-line zone-comment" aria-hidden="true" :style="{ '--i': records.length + 3 }">;; Query time: 13 msec</p>
  </section>
</template>
