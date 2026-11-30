<script setup>
import ArticleList from "@/components/ArticleList.vue";
import CredlyBadge from "@/components/CredlyBadge.vue";
import ExternalLink from "@/components/ExternalLink.vue";
import PageSection from "@/components/PageSection.vue";
import RepoList from "@/components/RepoList.vue";
import ZoneHero from "@/components/ZoneHero.vue";
import { articles } from "@/data/articles.js";
import { email, profiles } from "@/data/contact.js";
import { repos } from "@/data/repos.js";
import { useI18n } from "@/i18n/index.js";

const { t, to } = useI18n();

const featuredRepos = repos.filter((repo) => repo.featured);
const latestArticles = articles.slice(0, 3);
const workStack = ["PHP", "Laravel", "Go", "Lua", "MySQL", "PostgreSQL", "Redis", "ClickHouse", "RabbitMQ", "Docker", "JavaScript", "Vue", "Livewire"];
</script>

<template>
  <div>
    <ZoneHero />

    <PageSection id="about" :title="t.about.title">
      <p class="lead">{{ t.about.lead }}</p>
      <p>{{ t.about.body }}</p>
    </PageSection>

    <PageSection id="work" :title="t.work.title">
      <ol class="timeline">
        <li class="timeline-item">
          <p class="timeline-period"><time datetime="2025-02-13">2025</time>–{{ t.work.present }}</p>
          <h3>{{ t.work.lumiun.role }}</h3>
          <p class="timeline-org">{{ t.work.lumiun.org }}</p>
          <p>{{ t.work.lumiun.text }}</p>
          <p class="stack-line"><span>{{ t.work.stackLabel }}:</span> {{ workStack.join(", ") }}</p>
        </li>
      </ol>
    </PageSection>

    <PageSection id="education" :title="t.education.title">
      <ul class="plain-list">
        <li>
          <h3>{{ t.education.degree }}</h3>
          <p>{{ t.education.degreeSchool }}, {{ t.education.inProgress }}</p>
        </li>
        <li>
          <h3>{{ t.education.technical }}</h3>
          <p>{{ t.education.completed }}</p>
        </li>
      </ul>
    </PageSection>

    <!-- Atuação voluntária: fica fora de "Trabalho" porque não há vínculo com a AWS. -->
    <PageSection id="community" :title="t.community.title">
      <div class="timeline-item timeline-item--badge">
        <p class="timeline-period">{{ t.community.since }}</p>
        <h3>{{ t.community.role }}</h3>
        <p class="timeline-org">{{ t.community.org }}</p>
        <p>{{ t.community.text }}</p>
        <p><ExternalLink class="text-link" href="https://builder.aws.com/community/@svitorz">{{ t.community.link }}</ExternalLink></p>
        <CredlyBadge />
      </div>
    </PageSection>

    <PageSection id="projects" :title="t.projects.title">
      <p>{{ t.projects.homeIntro }}</p>
      <RepoList :repos="featuredRepos" />
      <p><RouterLink class="text-link" :to="to('/projects')">{{ t.projects.all(repos.length) }}</RouterLink></p>
    </PageSection>

    <PageSection id="writing" :title="t.writing.title">
      <p>{{ t.writing.intro }}</p>
      <p v-if="t.writing.languageNote" class="note">{{ t.writing.languageNote }}</p>
      <ArticleList :articles="latestArticles" />
      <p><RouterLink class="text-link" :to="to('/writing')">{{ t.writing.all(articles.length) }}</RouterLink></p>
    </PageSection>

    <PageSection id="contact" :title="t.contact.title">
      <p class="contact-email"><a :href="`mailto:${email}`">{{ email }}</a></p>
      <p>{{ t.contact.text }}</p>
      <ul class="profile-list">
        <li v-for="profile in profiles" :key="profile.name">
          <ExternalLink :href="profile.url">{{ profile.name }}</ExternalLink>
          <span class="profile-handle">{{ profile.handle }}</span>
        </li>
      </ul>
    </PageSection>
  </div>
</template>
