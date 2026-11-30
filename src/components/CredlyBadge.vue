<template>
  <div class="credly-slot">
    <div
      data-iframe-width="150"
      data-iframe-height="270"
      data-share-badge-id="4ed9a04c-69f4-41e7-a212-cb64be5072de"
      data-share-badge-host="https://www.credly.com"
    ></div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";

const SCRIPT_ID = "credly-embed";

// O embed do Credly procura os <div data-share-badge-id> quando o script carrega.
// Como o site é SPA, a home pode ser montada mais de uma vez; recriar o script
// faz o badge renderizar de novo sem depender de um carregamento de página.
onMounted(() => {
  document.getElementById(SCRIPT_ID)?.remove();

  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.type = "text/javascript";
  script.async = true;
  script.src = "https://cdn.credly.com/assets/utilities/embed.js";
  document.body.appendChild(script);
});
</script>
