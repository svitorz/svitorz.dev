import { computed } from "vue";
import { LOCALES } from "@/i18n/index.js";

// Datas ISO sem hora são lidas como UTC; forçar o horário local evita "um dia antes".
export function useFormatDate(locale) {
  const formatter = computed(
    () => new Intl.DateTimeFormat(LOCALES[locale.value].htmlLang, { day: "numeric", month: "short", year: "numeric" }),
  );
  return (iso) => formatter.value.format(new Date(`${iso}T00:00:00`));
}
