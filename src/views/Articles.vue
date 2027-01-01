<template>
  <div class="mx-auto mb-12 max-w-7xl px-3 py-4 text-gray-900 dark:text-gray-100 sm:px-6 sm:py-6 md:px-8">
    <header class="mb-5 sm:mb-7">
      <h1 class="text-center text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
        {{ $t("articles.title") }}
      </h1>
    </header>

    <!-- Modern tag filter -->
    <section
      :dir="$i18n.locale === 'fa' ? 'rtl' : 'ltr'"
      class="mb-7 overflow-hidden rounded-2xl border border-gray-200/80 bg-white/90 shadow-lg shadow-gray-950/[0.04] backdrop-blur-xl dark:border-gray-800/90 dark:bg-gray-900/90 dark:shadow-black/10 sm:mb-9"
    >

    <div class="flex min-w-0 items-center justify-between gap-1 px-2.5 py-3 min-[376px]:gap-1.5 sm:gap-3 sm:px-5 sm:py-5">

  <!-- Filter title and article count -->
  <div class="flex min-w-0 flex-1 items-center gap-1.5 min-[376px]:gap-2 sm:gap-3">

    <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 ring-1 ring-inset ring-blue-100 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-400/20 min-[376px]:h-8 min-[376px]:w-8 sm:h-10 sm:w-10 sm:rounded-xl">
      <svg viewBox="0 0 24 24" fill="none" class="h-3.5 w-3.5 min-[376px]:h-4 min-[376px]:w-4 sm:h-5 sm:w-5" aria-hidden="true">
        <path d="M4 7h16M7 12h10m-7 5h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        <circle cx="8" cy="7" r="2" fill="currentColor" />
        <circle cx="15" cy="12" r="2" fill="currentColor" />
      </svg>
    </div>

    <div class="min-w-0">
      <p class="truncate text-[10px] font-bold tracking-tight text-gray-900 dark:text-white min-[376px]:text-xs sm:text-base">
        {{ $t("articles.filterByTags") }}
      </p>

      <p class="mt-0.5 truncate text-[9px] text-gray-500 dark:text-gray-400 min-[376px]:text-[10px] sm:text-xs">
        {{ $t("articles.showingCount", { count: filteredArticles.length }) }}
      </p>
    </div>
  </div>

  <!-- Counter and clear filters -->
  <div class="flex shrink-0 items-center gap-0.5 whitespace-nowrap min-[376px]:gap-1 sm:gap-2">

    <span
      class="inline-flex shrink-0 items-center justify-center rounded-lg bg-gray-100 px-1.5 py-1.5 text-[10px] font-bold tabular-nums text-gray-700 dark:bg-gray-800 dark:text-gray-200 min-[376px]:px-2 min-[376px]:text-[11px] sm:min-w-12 sm:rounded-xl sm:px-3 sm:py-2 sm:text-sm"
      :aria-label="$t('articles.showingCount', { count: filteredArticles.length })"
    >
      {{ filteredArticles.length }}
      <span class="mx-0.5 text-gray-400 dark:text-gray-500 sm:mx-1">/</span>
      {{ articles.length }}
    </span>

    <button
      v-if="selectedTags.length"
      type="button"
      @click="clearFilters"
      class="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-lg px-1 py-1.5 text-[9px] font-semibold text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10 min-[376px]:gap-1 min-[376px]:px-1.5 min-[376px]:text-[10px] sm:gap-1.5 sm:rounded-xl sm:px-3 sm:py-2 sm:text-xs"
    >
      <svg viewBox="0 0 20 20" fill="none" class="h-3 w-3 shrink-0 min-[376px]:h-3.5 min-[376px]:w-3.5 sm:h-4 sm:w-4" aria-hidden="true">
        <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
      </svg>

      <span>{{ $t("articles.clearFilters") }}</span>
    </button>

  </div>
</div>
      <div class="border-t border-gray-100/90 dark:border-gray-800/90">
        <div
          role="group"
          :aria-label="$t('articles.filterByTags')"
          class="flex min-w-0 items-center gap-1.5 overflow-x-auto px-2.5 py-3 sm:gap-2 sm:px-5 sm:py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <button
            type="button"
            @click="clearFilters"
            :aria-pressed="selectedTags.length === 0"
            :class="[
              'inline-flex shrink-0 items-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 sm:gap-2 sm:px-3.5 sm:py-2.5 sm:text-sm',
              selectedTags.length === 0
                ? 'border-gray-900 bg-gray-900 text-white shadow-md shadow-gray-900/15 dark:border-white dark:bg-white dark:text-gray-950 dark:shadow-white/10'
                : 'border-gray-200 bg-gray-50/80 text-gray-600 hover:border-gray-300 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800/70 dark:text-gray-300 dark:hover:border-gray-600 dark:hover:bg-gray-800',
            ]"
          >
            <span>{{ $t("articles.title") }}</span>
            <span
              :class="[
                'rounded-lg px-2 py-0.5 text-[11px] font-bold tabular-nums',
                selectedTags.length === 0 ? 'bg-white/15 text-white dark:bg-gray-950/10 dark:text-gray-950' : 'bg-gray-200/80 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
              ]"
            >{{ articles.length }}</span>
          </button>

          <button
            v-for="tag in allTags.slice().reverse()"
            :key="tag"
            type="button"
            @click="toggleTag(tag)"
            :aria-pressed="selectedTags.includes(tag)"
            :class="[
              'inline-flex shrink-0 items-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 sm:gap-2 sm:px-3.5 sm:py-2.5 sm:text-sm',
              selectedTags.includes(tag)
                ? 'border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/20 ring-1 ring-inset ring-white/10'
                : 'border-gray-200 bg-white text-gray-600 hover:border-blue-300 hover:bg-blue-50/70 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-900/70 dark:text-gray-300 dark:hover:border-blue-500/50 dark:hover:bg-blue-500/10 dark:hover:text-blue-300',
            ]"
          >
            <span>{{ tagLabel(tag) }}</span>
            <span
              :class="[
                'rounded-lg px-2 py-0.5 text-[11px] font-bold tabular-nums',
                selectedTags.includes(tag) ? 'bg-white/15 text-white' : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400',
              ]"
            >{{ tagCount(tag) }}</span>
          </button>
        </div>
      </div>

      <div
        v-if="selectedTags.length"
        class="flex flex-wrap items-center gap-2 border-t border-gray-100/90 bg-gray-50/70 px-4 py-2.5 dark:border-gray-800/90 dark:bg-gray-950/40 sm:px-5"
      >
        <span class="text-[11px] font-medium text-gray-500 dark:text-gray-400">
          {{ $i18n.locale === 'fa' ? 'فیلترهای فعال' : 'Active filters' }}
        </span>
        <span
          v-for="tag in selectedTags"
          :key="tag"
          class="inline-flex items-center rounded-lg border border-blue-200/80 bg-blue-50 px-2 py-1 text-[11px] font-semibold text-blue-700 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-300"
        >{{ tagLabel(tag) }}</span>
      </div>
    </section>

    <!-- Articles -->
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <article v-for="article in filteredArticles" :key="article.id"
        class="group flex h-full flex-col overflow-hidden rounded-lg border border-gray-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl hover:shadow-gray-200/60 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700 dark:hover:shadow-black/20">
        <img :src="article.image" :alt="articleTitle(article)"
          class="mb-1 h-auto w-auto rounded-md aspect-video sm:mb-1 sm:h-40 md:h-auto" />

        <div class="flex flex-1 flex-col px-4 pb-4 pt-3 sm:px-5 sm:pb-5 sm:pt-3.5">
          <div v-if="article.tags && article.tags.length" class="mb-2 flex flex-wrap gap-1.5">
            <button v-for="tag in article.tags" :key="tag" type="button" @click="toggleTag(tag)"
              class="rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-950">
              {{ tagLabel(tag) }}
            </button>
          </div>

          <h2 class="mb-2 text-lg font-bold leading-snug text-gray-900 dark:text-white sm:text-xl">
            <router-link :to="'/Articles/' + article.slug" class="transition-colors hover:text-blue-600 dark:hover:text-blue-400">
              {{ articleTitle(article) }}
            </router-link>
          </h2>

          <p class="mb-5 flex-1 text-sm leading-6 text-gray-600 line-clamp-3 dark:text-gray-300">
            {{ articleExcerpt(article) }}
          </p>

          <router-link :to="'/Articles/' + article.slug"
            class="inline-flex items-center justify-between rounded-md border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-800 transition-all hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-gray-700 dark:text-gray-100 dark:hover:border-blue-500 dark:hover:bg-blue-600">
            <span>{{ $t("articles.readMore") }}</span>
            <span aria-hidden="true"
              :class="$i18n.locale === 'fa' ? 'inline-block rotate-180' : 'inline-block'">&#8594;</span>
          </router-link>
        </div>
      </article>

      <p v-if="filteredArticles.length === 0" class="col-span-full text-center text-gray-500 dark:text-gray-400">
        {{ $t("articles.noResults") }}
      </p>
    </div>
  </div>
</template>

<script>
import { articles } from "../data/articlesData";
import { localizeField } from "./utils/localization";

export default {
  name: "articles-1",
  data() {
    return {
      articles,
      selectedTags: [],
    };
  },
  computed: {
    locale() {
      return this.$i18n.locale;
    },
    allTags() {
      const tagSet = new Set();
      this.articles.forEach((article) => {
        (article.tags || []).forEach((tag) => tagSet.add(tag));
      });
      return Array.from(tagSet);
    },
    filteredArticles() {
      const sortedArticles = [...this.articles].sort((a, b) => b.id - a.id);
      if (this.selectedTags.length === 0) return sortedArticles;
      return sortedArticles.filter((article) =>
        this.selectedTags.some((tag) => (article.tags || []).includes(tag))
      );
    },
  },
  methods: {
    toggleTag(tag) {
      const index = this.selectedTags.indexOf(tag);
      if (index === -1) {
        this.selectedTags.push(tag);
      } else {
        this.selectedTags.splice(index, 1);
      }
    },
    clearFilters() {
      this.selectedTags = [];
    },
    tagCount(tag) {
      return this.articles.filter((article) => (article.tags || []).includes(tag)).length;
    },
    articleTitle(article) {
      return localizeField(article.title, this.locale);
    },
    articleExcerpt(article) {
      return localizeField(article.excerpt, this.locale);
    },
    tagLabel(tagKey) {
      const path = `articles.tags.${tagKey}`;
      if (this.$te(path)) {
        return this.$t(path);
      }
      return tagKey;
    },
  },
};
</script>