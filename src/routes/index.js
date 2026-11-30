import { createRouter, createWebHistory } from "vue-router";

const DEFAULT_TITLE = "Vitor Souza — Software Developer";

const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/Home.vue"),
    meta: { title: DEFAULT_TITLE },
  },
  {
    path: "/about",
    name: "about",
    component: () => import("@/views/About.vue"),
  },
  {
    path: "/projects",
    name: "projects",
    component: () => import("@/views/Projects.vue"),
    meta: { title: "Projetos — Vitor Souza" },
  },
  {
    path: "/writing",
    name: "writing",
    component: () => import("@/views/Writing.vue"),
    meta: { title: "Textos — Vitor Souza" },
  },
  {
    path: "/contact",
    name: "contact",
    component: () => import("@/views/Contact.vue"),
  },
  { path: "/:catchAll(.*)", redirect: "/" }, // fallback
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // Links com âncora (/#about) rolam até a seção; o resto volta ao topo.
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    return { top: 0 };
  },
});

router.afterEach((to) => {
  document.title = to.meta.title ?? DEFAULT_TITLE;
});

export default router;
