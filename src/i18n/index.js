import { computed } from "vue";
import { useRoute } from "vue-router";
import { messages } from "./messages.js";

// Português é o idioma padrão e vive na raiz; inglês vive sob /en.
export const LOCALES = {
  pt: { prefix: "", htmlLang: "pt-BR", ogLocale: "pt_BR" },
  en: { prefix: "/en", htmlLang: "en", ogLocale: "en_US" },
};

export const DEFAULT_LOCALE = "pt";

export function localePath(locale, path = "/") {
  const { prefix } = LOCALES[locale];
  if (!prefix) return path;
  return path === "/" ? prefix : `${prefix}${path}`;
}

// Remove o prefixo de idioma: "/en/projects" -> "/projects", "/en" -> "/".
export function stripLocale(path) {
  return path.replace(/^\/en(?=\/|$)/, "") || "/";
}

export function useI18n() {
  const route = useRoute();
  const locale = computed(() => route.meta.locale ?? DEFAULT_LOCALE);
  const t = computed(() => messages[locale.value]);
  const otherLocale = computed(() => (locale.value === "pt" ? "en" : "pt"));

  const to = (path, hash = "") => `${localePath(locale.value, path)}${hash}`;

  // Sem o hash: a âncora clicada antes já não diz onde a pessoa está lendo.
  // O router mantém a posição de scroll ao trocar só o idioma.
  const switchPath = computed(() => localePath(otherLocale.value, stripLocale(route.path)));

  return { locale, otherLocale, t, to, switchPath };
}
