<template>
  <section class="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-6">
    <!-- title -->
    <header class="mx-auto mb-10 max-w-3xl text-center">
      <h1 class="text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl">
        {{ $t("toolsPage.title") }}
      </h1>
      <p
        class="mt-2 sm:mt-3 md:mt-4 text-sm sm:text-base md:text-lg leading-6 sm:leading-7 md:leading-8 text-gray-600 dark:text-gray-300">
        {{ $t("toolsPage.description") }}
      </p>
    </header>

    <!-- Tools -->
    <div class="grid gap-6 lg:grid-cols-2">
      <ToolLinkCard
        v-for="tool in localizedTools"
        :key="tool.id"
        :title="tool.title"
        :description="tool.description"
        :href="tool.url"
        :icon="tool.id"
        :color="tool.color"
        :link-text="$t('toolsPage.linkText')"
        :status-text="$t('toolsPage.statusText')" />
    </div>
  </section>
</template>

<script>
import ToolLinkCard from "../components/ToolLinkCard.vue";
import { externalTools } from "../data/externalToolsData";
import { localizeField } from "./utils/localization";

export default {
  name: "ToolsView",
  components: { ToolLinkCard },
  computed: {
    localizedTools() {
      return externalTools.map((tool) => ({
        ...tool,
        title: localizeField(tool.title, this.$i18n.locale),
        description: localizeField(tool.description, this.$i18n.locale),
      }));
    },
  },
};
</script>