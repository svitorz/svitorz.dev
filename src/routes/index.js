import { createRouter, createWebHistory } from "vue-router";
import { LOCALES, DEFAULT_LOCALE, localePath, stripLocale } from "@/i18n/index.js";
import { messages } from "@/i18n/messages.js";

const SITE = "https://svitorz.dev";

const pages = [
  { path: "/", name: "home", component: () => import("@/views/Home.vue") },
  { path: "/projects", name: "projects", component: () => import("@/views/Projects.vue") },
  { path: "/writing", name: "writing", component: () => import("@/views/Writing.vue") },
];

// Cada página existe uma vez por idioma: "/projects" e "/en/projects".
const localizedRoutes = Object.keys(LOCALES).flatMap((locale) =>
  pages.map((page) => ({
    path: localePath(locale, page.path),
    name: `${locale}-${page.name}`,
    component: page.component,
    meta: { locale, page: page.name },
  })),
);

const routes = [
  ...localizedRoutes,
  // Páginas antigas: o conteúdo delas agora está em seções da home.
  { path: "/about", redirect: { path: "/", hash: "#about" } },
  { path: "/contact", redirect: { path: "/", hash: "#contact" } },
  { path: "/en/:catchAll(.*)", redirect: "/en" },
  { path: "/:catchAll(.*)", redirect: "/" },
];

const isLanguageSwitch = (to, from) =>
  from.meta.locale !== undefined &&
  to.meta.locale !== from.meta.locale &&
  stripLocale(to.path) === stripLocale(from.path);

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // Trocar só o idioma mantém a posição; links com âncora (/#about) rolam até
  // a seção; o resto volta ao topo.
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (isLanguageSwitch(to, from)) {
      return { left: window.scrollX, top: window.scrollY, behavior: "instant" };
    }
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    return { top: 0 };
  },
});

const setMeta = (selector, attr, value) => {
  document.head.querySelector(selector)?.setAttribute(attr, value);
};

// Mantém título, idioma do documento e metadados de SEO em sincronia com a rota.
router.afterEach((to) => {
  const locale = to.meta.locale ?? DEFAULT_LOCALE;
  const page = to.meta.page ?? "home";
  const { title, description } = messages[locale].meta[page];
  const basePath = stripLocale(to.path);

  document.title = title;
  document.documentElement.lang = LOCALES[locale].htmlLang;
  setMeta('meta[name="description"]', "content", description);
  setMeta('meta[property="og:title"]', "content", title);
  setMeta('meta[property="og:description"]', "content", description);
  setMeta('meta[property="og:locale"]', "content", LOCALES[locale].ogLocale);
  setMeta('meta[property="og:url"]', "content", `${SITE}${to.path}`);
  setMeta('link[rel="canonical"]', "href", `${SITE}${to.path}`);
  for (const code of Object.keys(LOCALES)) {
    setMeta(`link[rel="alternate"][hreflang="${LOCALES[code].htmlLang}"]`, "href", `${SITE}${localePath(code, basePath)}`);
  }
  setMeta('link[rel="alternate"][hreflang="x-default"]', "href", `${SITE}${basePath}`);
});

export default router;
