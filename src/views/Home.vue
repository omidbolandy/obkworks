<template>
  <main
    class="container mx-auto space-y-10 pb-12 sm:my-12 md:my-16 lg:my-5 px-4 sm:px-6 lg:px-8 max-w-14xl">

    <!-- Hero Section -->
    <section
      class="flex flex-col-reverse md:flex-row items-center justify-between gap-8 pt-4 md:pt-10">
      <div class="flex-1 space-y-4 text-center md:text-left rtl:md:text-right">
        <span class="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-700 dark:border-green-400/30 dark:bg-green-400/10 dark:text-green-400">
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
            <span class="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
          </span>
          {{ $t("home.hero.availableBadge") }}
        </span>
        <div class="flex flex-wrap items-baseline gap-x-3 justify-center md:justify-start">
          <p class="text-3xl font-extrabold tracking-tight sm:text-5xl">
            {{ $t("home.hero.hi") }}
          </p>
          <h1 class="text-3xl font-extrabold tracking-tight sm:text-5xl">
            <span class="text-blue-600 dark:text-blue-400">{{ $t("home.hero.name") }} </span>
          </h1>
          <p class="text-3xl font-extrabold tracking-tight sm:text-5xl w-full text-center md:w-auto md:text-left rtl:md:text-right" v-if="$i18n.locale === 'fa'">
            {{ $t("home.hero.name1") }}
          </p>
        </div>
        <h2
          class="text-lg sm:text-xl font-semibold text-gray-700 dark:text-gray-300">
          {{ $t("home.hero.title") }}
        </h2>
        <p
          class="text-base leading-relaxed text-gray-600 dark:text-gray-400 max-w-2xl mx-auto md:mx-0">
          {{ $t("home.hero.description") }}
        </p>
        <div
          class="flex flex-wrap items-center justify-center gap-3 pt-2 md:justify-start">
          <!-- Projects -->
          <router-link
            to="/Projects"
            class="relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-500 to-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-[1.02] hover:from-blue-500 hover:to-indigo-500 hover:shadow-xl hover:shadow-blue-500/40 active:scale-[0.98] dark:shadow-blue-900/40 dark:hover:shadow-blue-500/30">
            <span
              class="absolute inset-0 bg-white/20 opacity-0 transition-opacity hover:opacity-100"></span>
            <svg
              class="relative z-10 h-4 w-4 shrink-0"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
              stroke-linecap="round"
              stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
            <span class="relative z-10">
              {{ $t("home.hero.projectsButton") }}
            </span>
            <svg
              class="relative z-10 h-4 w-4 transition-transform ltr:rotate-180 rtl:rotate-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
          </router-link>

          <!-- Tools -->
          <router-link
            to="/Tools"
            :aria-label="$t('home.hero.toolsButton')"
            class="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 to-orange-500/10 px-6 py-3 text-sm font-semibold text-amber-700 shadow-sm backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:border-amber-500/60 hover:from-amber-500/20 hover:to-orange-500/20 hover:shadow-md active:scale-[0.98] dark:border-amber-400/30 dark:from-amber-400/10 dark:to-orange-400/10 dark:text-amber-400 dark:hover:border-amber-400/50 dark:hover:from-amber-400/20 dark:hover:to-orange-400/20">
            <svg
              class="h-4 w-4 shrink-0"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
              stroke-linecap="round"
              stroke-linejoin="round">
              <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
            </svg>
            <span>{{ $t("home.hero.toolsButton") }}</span>
            <svg
              class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 ltr:rotate-180 rtl:rotate-0"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
          </router-link>

          <!-- WordPress -->
          <router-link
            to="/wordpress"
            class="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#21759b]/30 bg-gradient-to-r from-[#21759b]/10 to-[#00a0d2]/10 px-6 py-3 text-sm font-semibold text-[#135e7d] shadow-sm backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:border-[#21759b]/60 hover:from-[#21759b]/20 hover:to-[#00a0d2]/20 hover:shadow-md active:scale-[0.98] dark:border-[#00a0d2]/30 dark:from-[#00a0d2]/10 dark:to-[#21759b]/10 dark:text-[#6fc3e6] dark:hover:border-[#00a0d2]/50 dark:hover:from-[#00a0d2]/20 dark:hover:to-[#21759b]/20">
            <svg class="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 100 20 10 10 0 000-20zM3.6 12c0-1.26.27-2.46.75-3.54l4.17 11.42A8.42 8.42 0 013.6 12zm8.4 8.4a8.36 8.36 0 01-2.37-.34l2.52-7.31 2.58 7.07a.86.86 0 00.06.12 8.38 8.38 0 01-2.79.46zm1.03-12.33c.5-.03.96-.08.96-.08.45-.05.4-.72-.06-.7 0 0-1.36.11-2.24.11-.82 0-2.21-.11-2.21-.11-.46-.02-.51.68-.06.7 0 0 .43.05.88.08l1.31 3.59-1.84 5.51-3.06-9.1c.5-.03.96-.08.96-.08.45-.05.4-.72-.06-.7 0 0-1.36.11-2.24.11-.16 0-.34 0-.54-.01A8.38 8.38 0 0112 3.6c1.76 0 3.37.63 4.62 1.68-.03 0-.06-.01-.1-.01-.82 0-1.4.71-1.4 1.48 0 .69.4 1.27.82 1.96.32.56.69 1.28.69 2.32 0 .72-.28 1.56-.64 2.73l-.84 2.8-3.04-9.09zm6.47 1.1A8.4 8.4 0 0120.4 12a8.38 8.38 0 01-5.1 7.72l2.58-7.45c.48-1.21.64-2.18.64-3.04 0-.31-.02-.6-.06-.86z"/>
            </svg>
            <span>{{ $t("nav.wordpress") }}</span>
            <svg
              class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 ltr:rotate-180 rtl:rotate-0"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
          </router-link>

          <!-- Articles -->
          <router-link
            to="/Articles"
            :aria-label="$t('home.hero.articlesButton')"
            class="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-sky-500/30 bg-gradient-to-r from-sky-500/10 to-cyan-500/10 px-6 py-3 text-sm font-semibold text-sky-700 shadow-sm backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:border-sky-500/60 hover:from-sky-500/20 hover:to-cyan-500/20 hover:shadow-md active:scale-[0.98] dark:border-sky-400/30 dark:from-sky-400/10 dark:to-cyan-400/10 dark:text-sky-400 dark:hover:border-sky-400/50 dark:hover:from-sky-400/20 dark:hover:to-cyan-400/20">
            <svg
              class="h-5 w-5 shrink-0"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
              stroke-linecap="round"
              stroke-linejoin="round">
              <path d="M4 4h12l4 4v12H4V4z"/>
              <path d="M16 4v4h4"/>
              <path d="M8 11h8M8 14h8M8 17h5"/>
            </svg>
            <span>{{ $t("home.hero.articlesButton") }}</span>
            <svg
              class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 ltr:rotate-180 rtl:rotate-0"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
          </router-link>

          <a
            href="https://hub.obkworks.tr"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="$t('ecosystemHub.button')"
            class="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-violet-500/30 bg-gradient-to-r from-violet-500/10 via-indigo-500/10 to-fuchsia-500/10 px-5 py-3 text-sm font-semibold text-violet-800 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/60 hover:from-violet-500/20 hover:via-indigo-500/20 hover:to-fuchsia-500/20 hover:shadow-md active:translate-y-0 dark:border-violet-400/30 dark:from-violet-400/10 dark:via-indigo-400/10 dark:to-fuchsia-400/10 dark:text-violet-300 dark:hover:border-violet-400/50 dark:hover:from-violet-400/20 dark:hover:via-indigo-400/20 dark:hover:to-fuchsia-400/20 motion-reduce:transition-none">
            <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-400/15 to-transparent transition-transform duration-700 group-hover:translate-x-full rtl:translate-x-full rtl:group-hover:-translate-x-full motion-reduce:transition-none"></span>
            <svg class="relative z-10 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="3" />
              <circle cx="5" cy="5" r="1.5" />
              <circle cx="19" cy="5" r="1.5" />
              <circle cx="5" cy="19" r="1.5" />
              <circle cx="19" cy="19" r="1.5" />
              <path d="m9.9 9.9-3.8-3.8m7.9 3.8 3.8-3.8m-7.9 7.9-3.8 3.8m7.9-3.8 3.8 3.8" />
            </svg>
            <span class="relative z-10">{{ $t('ecosystemHub.button') }}</span>
            <svg class="relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M14 4h6v6m-11 3L20 4" />
              <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
            </svg>
          </a>
        </div>
      </div>

      <!-- Hero Logo/Image -->
      <div
        class="w-40 h-40 sm:w-56 sm:h-56 rounded-full flex items-center justify-center shadow-lg text-white text-5xl sm:text-7xl animate-pulse [animation-duration:4s]">
        <img src="/src/assets/obk-Logo-2.webp" alt="obkworks - Personal Web Portfolio and Network Infrastructure Labs Logo" class="rounded-full" />
      </div>
    </section>

    <!-- About This Website -->
    <section
      class="p-6 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20 backdrop-blur-sm shadow-sm hover:border-blue-500/30 transition-colors">
      <h2 class="text-2xl font-bold mb-4 flex items-center gap-2">
        <svg
          class="w-5 h-5 stroke-current"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
        {{ $t("aboutWebsite.title") }}
      </h2>
      <p class="leading-relaxed text-gray-700 dark:text-gray-300">
          {{ $t("aboutWebsite.part1") }}
        <span class="font-semibold text-green-500">{{ $t("aboutWebsite.vue") }}</span>
          {{ $t("aboutWebsite.part2") }}
        <span class="font-semibold text-sky-500">{{ $t("aboutWebsite.tailwind") }}</span>
          {{ $t("aboutWebsite.part3") }}
        <span class="font-semibold text-[#8b5cf6]">{{ $t("aboutWebsite.cloudflare") }}</span>
          {{ $t("aboutWebsite.part4") }}
      </p>
    </section>

    <!-- About Me -->
    <section
      class="p-6 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20 backdrop-blur-sm shadow-sm hover:border-blue-500/30 transition-colors">
      <h2 class="text-2xl font-bold mb-4 flex items-center gap-2">
        <svg
          class="w-6 h-6 text-gray-850 dark:text-gray-100"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
        </svg>
        <span>{{ $t("home.about.title") }}</span>
      </h2>
      <p class="text-base leading-relaxed text-gray-600 dark:text-gray-300">
        {{ $t("home.about.textPart1") }}
        <span class="text-blue-500 font-semibold">Cisco</span>
        {{ $t("home.about.textPart2") }}
        <span class="text-green-500 font-semibold">Vue.js</span>
        {{ $t("home.about.textPart3") }}
        <span class="text-sky-500 font-semibold">Tailwind CSS</span>
        {{ $t("home.about.textPart4") }}
      </p>
    </section>

    <!-- Academic Education Section -->
    <section class="p-6 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20 backdrop-blur-sm shadow-sm hover:border-blue-500/30 transition-colors">
      <div class="flex items-center gap-3">
        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        </div>
        <h2 class="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
          {{ $t("home.education.sectionTitle") }}
        </h2>
      </div>

      <!-- Timeline Container -->
      <div class="mt-6 border-s-2 border-blue-500/30 ps-3 dark:border-blue-400/30 sm:ps-6 [@media(max-width:320px)]:ps-2.5 space-y-8">
        <!-- Master's Degree -->
        <div class="relative">
          <div class="absolute top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-blue-600 ltr:-left-[18px] rtl:-right-[18px] sm:h-3.5 sm:w-3.5 ltr:sm:-left-[32px] rtl:sm:-right-[32px] dark:border-gray-900 dark:bg-blue-400 [@media(max-width:320px)]:h-2 [@media(max-width:320px)]:w-2 ltr:[@media(max-width:320px)]:-left-[15px] rtl:[@media(max-width:320px)]:-right-[15px]">
          </div>
          <h3 class="text-base font-semibold text-gray-900 dark:text-white sm:text-lg">
            {{ $t("home.education.masterDegree") }}
          </h3>
          <div class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-blue-600 dark:text-blue-400">
            <span>{{ $t("home.education.university") }}</span>
            <span class="text-gray-400 dark:text-gray-600">•</span>
            <span class="text-gray-500 dark:text-gray-400">{{ $t("home.education.location") }}</span>
          </div>
          <p class="mt-1 font-mono text-xs text-gray-600 dark:text-gray-300">
            {{ $t("home.education.masterDuration") }}
          </p>
        </div>

        <!-- Bachelor's Degree -->
        <div class="relative">
          <div class="absolute top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-blue-600 ltr:-left-[18px] rtl:-right-[18px] sm:h-3.5 sm:w-3.5 ltr:sm:-left-[32px] rtl:sm:-right-[32px] dark:border-gray-900 dark:bg-blue-400 [@media(max-width:320px)]:h-2 [@media(max-width:320px)]:w-2 ltr:[@media(max-width:320px)]:-left-[15px] rtl:[@media(max-width:320px)]:-right-[15px]">
          </div>
          <h3 class="text-base font-semibold text-gray-900 dark:text-white sm:text-lg">
            {{ $t("home.education.degree") }}
          </h3>
          <div class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-blue-600 dark:text-blue-400">
            <span>{{ $t("home.education.university") }}</span>
            <span class="text-gray-400 dark:text-gray-600">•</span>
            <span class="text-gray-500 dark:text-gray-400">{{ $t("home.education.location") }}</span>
          </div>
          <p class="mt-1 font-mono text-xs text-gray-600 dark:text-gray-300">
            {{ $t("home.education.duration") }}
          </p>
        </div>
      </div>
    </section>

    <!-- Specialized Toolkit -->
    <section class="space-y-6">
      <div class="text-center md:text-left rtl:md:text-right">
        <h2 class="text-2xl font-bold">{{ $t("home.skills.title") }}</h2>
        <p class="text-sm text-gray-500 dark:text-gray-400">
          {{ $t("home.skills.subtitle") }}
        </p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          class="p-5 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20">
          <h3 class="font-bold text-blue-600 dark:text-blue-400 mb-3">
            🌐 {{ $t("home.skills.categories.network.title") }}
          </h3>
          <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-400 ltr text-left">
            {{ $t("home.skills.categories.network.text") }}
          </p>
        </div>
        <div
          class="p-5 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20">
          <h3 class="font-bold text-purple-600 dark:text-purple-400 mb-3">
            🖥️ {{ $t("home.skills.categories.virtualization.title") }}
          </h3>
          <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-400 ltr text-left">
             {{ $t("home.skills.categories.virtualization.text") }}
          </p>
        </div>
        <div
          class="p-5 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20">
          <h3 class="font-bold text-green-600 dark:text-green-400 mb-3">
            ⚡ {{ $t("home.skills.categories.web.title") }}
          </h3>
          <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-400 ltr text-left">
            {{ $t("home.skills.categories.web.text") }}
          </p>
        </div>
        <div
          class="p-5 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20">
          <h3 class="font-bold text-amber-600 dark:text-amber-400 mb-3">
            🛠️ {{ $t("home.skills.categories.tools.title") }}
          </h3>
          <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-400 ltr text-left">
            {{ $t("home.skills.categories.tools.text") }}
          </p>
        </div>
        <div
          class="p-5 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20">
          <h3
            class="font-bold text-rose-600 dark:text-rose-400 mb-3 flex items-center gap-1.5">
            <svg
              class="w-5 h-5 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" fill="none" />
              <path d="M8 21h8" />
              <path d="M12 17v4" />
              <path d="M17 8l-3 3 3 3" />
              <path d="M14 11h6" />
            </svg>
            <span>{{ $t("home.skills.categories.remoteManagement.title") }}</span>
          </h3>
          <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-400 ltr text-left">
            {{ $t("home.skills.categories.remoteManagement.text") }}
          </p>
        </div>

        <!-- Office Automation Systems Card -->
        <div
          class="p-5 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20">
          <h3 class="font-bold text-teal-600 dark:text-teal-400 mb-3">
            📑 {{ $t("home.skills.categories.officeAutomation.title") }}
          </h3>
          <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-400 ltr text-left">
            {{ $t("home.skills.categories.officeAutomation.text") }}
          </p>
        </div>
      </div>
    </section>

    <!-- Online Tools Teaser -->
    <section
      class="p-6 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20 backdrop-blur-sm shadow-sm hover:border-blue-500/30 transition-colors">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
            <svg class="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
            {{ $t("home.toolsTeaser.title") }}
          </h2>
          <p class="mt-2 max-w-xl text-sm leading-6 text-gray-600 dark:text-gray-300">
            {{ $t("home.toolsTeaser.description") }}
          </p>
        </div>
        <router-link
          to="/Tools"
          class="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-gray-200/80 bg-white/60 px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-blue-500/50 hover:bg-blue-50/50 hover:text-blue-600 dark:border-gray-700/80 dark:bg-gray-800/60 dark:text-gray-200 dark:hover:border-blue-400/50 dark:hover:bg-blue-950/20 dark:hover:text-blue-400">
          {{ $t("home.toolsTeaser.cta") }}
          <svg class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 ltr:rotate-180 rtl:rotate-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
        </router-link>
      </div>
      <div class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <a
          v-for="tool in localizedTools"
          :key="tool.id"
          :href="tool.url"
          target="_blank"
          rel="noopener noreferrer"
          class="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200/70 bg-white/70 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-gray-700/70 dark:bg-gray-900/60"
          :class="cardStyle(tool.id).hover">
          <span class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r" :class="cardStyle(tool.id).bar"></span>
          <span
            class="flex h-14 w-14 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
            :class="cardStyle(tool.id).iconBox">
            <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="cardStyle(tool.id).icon"></svg>
          </span>
          <h3 class="mt-4 flex-1 text-base font-bold text-gray-900 dark:text-white">
            <bdi>{{ tool.shortName }}</bdi>
          </h3>
          <div class="mt-4 flex items-center justify-between">
            <span class="text-sm font-semibold" :class="cardStyle(tool.id).link">
              {{ $t("toolsPage.linkText") }}
            </span>
            <span
              class="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-110 rtl:group-hover:-translate-x-1"
              :class="cardStyle(tool.id).bar">
              <svg class="h-4 w-4 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L20 12l-6.5 7.5M20 12H4" />
              </svg>
            </span>
          </div>
        </a>
      </div>
    </section>

    <!-- Work Experience / Internship Section-->
    <section class="space-y-6">
      <div class="text-center md:text-left rtl:md:text-right">
        <h2 class="text-2xl font-bold text-gray-800 dark:text-white">
          {{ $t("experience.title") }}
        </h2>
        <p class="text-sm text-gray-500 dark:text-gray-400">
          {{ $t("experience.subtitle") }}
        </p>
      </div>
      <div
        class="relative border-l-2 border-gray-200 dark:border-gray-600 ml-4 md:ml-6 rtl:border-l-0 rtl:border-r-2 rtl:mr-4 rtl:md:mr-6 rtl:ml-0 pl-6 rtl:pl-0 rtl:pr-6 space-y-8">
        <div class="relative">
          <span
            class="absolute flex items-center justify-center w-6 h-6 bg-blue-100 dark:bg-blue-900/50 rounded-full -left-[37px] rtl:-right-[37px] rtl:left-auto top-1.5 ring-4 ring-white dark:ring-gray-900">
            <svg
              class="w-3.5 h-3.5 text-blue-600 dark:text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2.5">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
          </span>
          <div
            class="p-6 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20 backdrop-blur-sm shadow-sm hover:border-blue-500/30 transition-colors">
            <div
              class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 class="text-lg font-bold text-gray-800 dark:text-white">
                  {{ $t("experience.role") }}
                </h3>
                <p class="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  🏢 {{ $t("experience.company") }}
                </p>
              </div>
              <span
                class="inline-flex items-center self-start sm:self-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200/50 dark:border-gray-700/50">
                📅 {{ $t("experience.date") }}
              </span>
            </div>
            <div class="space-y-3">
              <h4
                class="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                {{ $t("experience.tasksTitle") }}
              </h4>
              <ul class="space-y-2.5">
                <li
                  v-for="(task, index) in $tm('experience.tasks')"
                  :key="index"
                  class="text-sm text-gray-600 dark:text-gray-300 flex items-start gap-2">
                  <span class="text-blue-500 mt-0.5 select-none">•</span>
                  <span class="flex-1">{{ task }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- The Path of Personal Development and Purpose -->
    <section
      class="p-6 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20 backdrop-blur-sm shadow-sm hover:border-blue-500/30 transition-colors">
      <h2 class="text-xl font-bold mb-2">🚀 {{ $t("home.roadmap.title") }}</h2>
      <p class="text-sm text-gray-600 dark:text-gray-400 mb-6">
        {{ $t("home.roadmap.description") }}
      </p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
        <div
          v-for="(step, index) in $tm('home.roadmap.steps')"
          :key="index"
          class="relative p-4 rounded-lg bg-white/80 dark:bg-gray-800/60 shadow-sm border-l-4 border-blue-500 rtl:border-l-0 rtl:border-r-4">
          <span
            class="absolute top-2 right-3 rtl:left-3 rtl:right-auto text-xs font-bold text-blue-500/30"
            >#{{ index + 1 }}</span>
          <p
            class="text-sm font-semibold text-gray-700 dark:text-gray-200 pr-6 rtl:pl-6 rtl:pr-0 pt-1">
            {{ step }}
          </p>
        </div>
      </div>
    </section>

    <!-- Open for Work CTA -->
    <section
      class="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-600 via-blue-700 to-sky-800 p-6 shadow-lg shadow-blue-500/20 dark:from-blue-950 dark:via-slate-900 dark:to-gray-900 dark:shadow-black/30 sm:p-10 lg:p-12">
      <div class="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-10 text-center lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:text-start">
        <!-- Content -->
        <div class="flex max-w-xl flex-col items-center gap-5 lg:items-start">
          <h2 class="text-xl font-extrabold tracking-tight text-white sm:text-2xl md:text-3xl">
            {{ $t("home.cta.title") }}
          </h2>
          <p class="text-sm leading-relaxed text-blue-100 sm:text-base">
            {{ $t("home.cta.description") }}
          </p>
          <router-link
            to="/contact"
            class="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500">
            <span>{{ $t("home.cta.button") }}</span>
            <svg
              class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 ltr:rotate-180 rtl:rotate-0"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
          </router-link>
        </div>

        <!-- Decorative network graphic (fills the empty side on desktop) -->
        <div class="hidden shrink-0 lg:block" aria-hidden="true">
          <svg class="h-64 w-64 xl:h-72 xl:w-72" viewBox="0 0 280 280" fill="none">
            <defs>
              <linearGradient id="ctaNetLine" x1="0" y1="0" x2="280" y2="280" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="white" stop-opacity="0.45" />
                <stop offset="100%" stop-color="white" stop-opacity="0.08" />
              </linearGradient>
              <radialGradient id="ctaNetNode" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stop-color="white" stop-opacity="0.95" />
                <stop offset="100%" stop-color="#93c5fd" stop-opacity="0.6" />
              </radialGradient>
            </defs>

            <!-- faint orbit rings for depth -->
            <circle cx="140" cy="140" r="118" stroke="white" stroke-opacity="0.08" stroke-width="1" />
            <circle cx="140" cy="140" r="85" stroke="white" stroke-opacity="0.1" stroke-width="1" />

            <!-- connections -->
            <g stroke="url(#ctaNetLine)" stroke-width="1.5">
              <line x1="140" y1="140" x2="60" y2="70" />
              <line x1="140" y1="140" x2="225" y2="65" />
              <line x1="140" y1="140" x2="235" y2="165" />
              <line x1="140" y1="140" x2="175" y2="235" />
              <line x1="140" y1="140" x2="70" y2="210" />
              <line x1="140" y1="140" x2="45" y2="135" />
              <line x1="60" y1="70" x2="100" y2="35" />
              <line x1="225" y1="65" x2="255" y2="105" />
              <line x1="70" y1="210" x2="45" y2="135" />
              <line x1="175" y1="235" x2="235" y2="165" />
            </g>

            <!-- secondary (fainter) nodes -->
            <g fill="white" fill-opacity="0.35">
              <circle cx="100" cy="35" r="4" />
              <circle cx="255" cy="105" r="4" />
              <circle cx="45" cy="135" r="4" />
            </g>

            <!-- primary nodes -->
            <g>
              <circle cx="140" cy="140" r="13" fill="url(#ctaNetNode)" />
              <circle cx="60" cy="70" r="8" fill="url(#ctaNetNode)" />
              <circle cx="225" cy="65" r="8" fill="url(#ctaNetNode)" />
              <circle cx="235" cy="165" r="8" fill="url(#ctaNetNode)" />
              <circle cx="175" cy="235" r="8" fill="url(#ctaNetNode)" />
              <circle cx="70" cy="210" r="8" fill="url(#ctaNetNode)" />
            </g>

            <!-- soft pulse on the central node -->
            <circle cx="140" cy="140" r="13" fill="none" stroke="white" stroke-opacity="0.5" stroke-width="1.5">
              <animate attributeName="r" values="13;30;13" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0;0.5" dur="3.5s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>
      </div>
      <div class="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl sm:h-64 sm:w-64"></div>
      <div class="pointer-events-none absolute -bottom-20 -start-10 h-48 w-48 rounded-full bg-white/10 blur-2xl sm:h-64 sm:w-64"></div>
    </section>

    <!-- Contact Me -->
    <footer
      class="text-center space-y-4 py-6 border-t p-6 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/40 dark:border-gray-700/20 backdrop-blur-sm shadow-sm hover:border-blue-500/30 transition-colors">
      <h2 class="text-xl font-bold text-gray-800 dark:text-white">
        {{ $t("home.contact.title") }}
      </h2>
      <p class="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
        {{ $t("home.contact.subtitle") }}
      </p>

      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 mx-3">
          <!-- GitHub -->
          <a
            href="https://github.com/omidbolandy"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="$t('contact.links.github')"
            class="group flex min-w-0 items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-gray-900 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-800 dark:bg-gray-800 dark:hover:border-gray-700">
            <span
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-800 transition group-hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:group-hover:bg-gray-700"
              aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" class="h-6 w-16">
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.77 2.06 3.72 1.56.1-.72.39-1.22.7-1.5-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.22-5.08 5.49.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/>
              </svg>
            </span>
            <span class="min-w-0 flex-1">
              <span class="block font-semibold text-gray-900 dark:text-white">
                GitHub
              </span>
              <span class="mt-1 block truncate text-xs text-gray-500 dark:text-gray-400">
                {{ $t("contact.links.githubDescription") }}
              </span>
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              class="h-4 w-4 shrink-0 text-gray-400 transition group-hover:text-blue-600 dark:group-hover:text-blue-400"
              aria-hidden="true">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>

          <!-- LinkedIn -->
          <a
            href="https://www.linkedin.com/in/omid-bolandy"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="$t('contact.links.linkedin')"
            class="group flex min-w-0 items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-blue-900 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-800 dark:bg-gray-800 dark:hover:border-blue-900">
            <span
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-300 dark:bg-blue-800 dark:text-blue-300 dark:group-hover:bg-blue-900"
              aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" class="h-6 w-6">
                <path
                  d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.96V9.19h2.97v9.56ZM6.45 7.88a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.87h-2.96v-4.65c0-1.11-.02-2.53-1.54-2.53-1.55 0-1.79 1.2-1.79 2.45v4.73H9.5V9.19h2.84v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.57 1.97 3.57 4.53v5.27Z"/>
              </svg>
            </span>
            <span class="min-w-0 flex-1">
              <span class="block font-semibold text-gray-900 dark:text-white">
                LinkedIn
              </span>
              <span class="mt-1 block truncate text-xs text-gray-500 dark:text-gray-400">
                {{ $t("contact.links.linkedinDescription") }}
              </span>
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              class="h-4 w-4 shrink-0 text-gray-400 transition group-hover:text-blue-600 dark:group-hover:text-blue-400"
              aria-hidden="true">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>

          <!-- Telegram -->
          <a
            href="https://t.me/obkWorksBot"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="$t('contact.links.telegram')"
            class="group flex min-w-0 items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-sky-900 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-sky-500 dark:border-gray-800 dark:bg-gray-800 dark:hover:border-sky-900">
            <span
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 transition group-hover:bg-sky-300 dark:bg-sky-800 dark:text-sky-300 dark:group-hover:bg-sky-900"
              aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" class="h-6 w-6">
                <path
                  d="M21.8 3.2 18.6 20c-.24 1.18-.88 1.47-1.78.92l-4.92-3.63-2.37 2.28c-.26.26-.48.48-.98.48l.35-5.01 9.12-8.24c.4-.35-.09-.55-.62-.2L6.12 13.75 1.28 12.24c-1.05-.33-1.07-1.05.22-1.55L20.43 3.3c.87-.32 1.63.21 1.37 1.9Z"/>
              </svg>
            </span>
            <span class="min-w-0 flex-1">
              <span class="block font-semibold text-gray-900 dark:text-white">
                Telegram
              </span>
              <span class="mt-1 block truncate text-xs text-gray-500 dark:text-gray-400">
                {{ $t("contact.links.telegramDescription") }}
              </span>
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              class="h-4 w-4 shrink-0 text-gray-400 transition group-hover:text-sky-600 dark:group-hover:text-sky-400"
              aria-hidden="true">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>

          <!-- Email with Copy Action -->
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=omidbolandy@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            title="omidbolandy@gmail.com"
            class="group flex min-w-0 items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-900 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-gray-800 dark:bg-gray-800 dark:hover:border-emerald-900 cursor-pointer relative">
            <span
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-300 dark:bg-emerald-800 dark:text-emerald-300 dark:group-hover:bg-emerald-900"
              aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                class="h-6 w-6">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </span>

            <span class="min-w-0 flex-1">
              <span class="block font-semibold text-gray-900 dark:text-white">
                Email
              </span>
              <span class="mt-1 block truncate text-xs text-gray-500 dark:text-gray-400">
                {{ $t("contact.links.emailDescription") }}
              </span>
            </span>

            <button
              type="button"
              @click.stop.prevent="copyEmail('omidbolandy@gmail.com')"
              class="p-1 rounded-md text-gray-400 transition hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
              title="Copy Email">
              <svg
                v-if="copied"
                class="w-4 h-4 text-green-600 dark:text-green-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <svg
                v-else
                class="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.7">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>

            <span
              v-if="copied"
              class="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-900 dark:bg-white px-2 py-1 text-[10px] font-semibold text-white dark:text-gray-900 shadow-lg z-10">
              {{ $t("home.contact.copied") || "Copied!" }}
            </span>
          </a>
        </div>
    </footer>
  </main>
</template>

<script>
import logoImg from "@/assets/obk-Logo-2.webp";
import { externalTools } from "../data/externalToolsData";
import { localizeField } from "./utils/localization";

const colorStyles = {
  blue: {
    bar: "from-blue-500 to-sky-500",
    hover: "hover:border-blue-400 hover:shadow-blue-500/15 dark:hover:border-blue-500",
    iconBox: "bg-blue-100 text-blue-600 ring-blue-200/60 dark:bg-blue-900/40 dark:text-blue-300 dark:ring-blue-500/20",
    link: "text-blue-700 dark:text-blue-300",
  },
  purple: {
    bar: "from-purple-500 to-fuchsia-500",
    hover: "hover:border-purple-400 hover:shadow-purple-500/15 dark:hover:border-purple-500",
    iconBox: "bg-purple-100 text-purple-600 ring-purple-200/60 dark:bg-purple-900/40 dark:text-purple-300 dark:ring-purple-500/20",
    link: "text-purple-700 dark:text-purple-300",
  },
  emerald: {
    bar: "from-emerald-500 to-teal-500",
    hover: "hover:border-emerald-400 hover:shadow-emerald-500/15 dark:hover:border-emerald-500",
    iconBox: "bg-emerald-100 text-emerald-600 ring-emerald-200/60 dark:bg-emerald-900/40 dark:text-emerald-300 dark:ring-emerald-500/20",
    link: "text-emerald-700 dark:text-emerald-300",
  },
  amber: {
    bar: "from-amber-500 to-orange-500",
    hover: "hover:border-amber-400 hover:shadow-amber-500/15 dark:hover:border-amber-500",
    iconBox: "bg-amber-100 text-amber-600 ring-amber-200/60 dark:bg-amber-900/40 dark:text-amber-300 dark:ring-amber-500/20",
    link: "text-amber-700 dark:text-amber-300",
  },
  rose: {
    bar: "from-rose-500 to-pink-500",
    hover: "hover:border-rose-400 hover:shadow-rose-500/15 dark:hover:border-rose-500",
    iconBox: "bg-rose-100 text-rose-600 ring-rose-200/60 dark:bg-rose-900/40 dark:text-rose-300 dark:ring-rose-500/20",
    link: "text-rose-700 dark:text-rose-300",
  },
  orange: {
    bar: "from-orange-500 to-amber-500",
    hover: "hover:border-orange-400 hover:shadow-orange-500/15 dark:hover:border-orange-500",
    iconBox: "bg-orange-100 text-orange-600 ring-orange-200/60 dark:bg-orange-900/40 dark:text-orange-300 dark:ring-orange-500/20",
    link: "text-orange-700 dark:text-orange-300",
  },
  cyan: {
    bar: "from-cyan-500 to-teal-500",
    hover: "hover:border-cyan-400 hover:shadow-cyan-500/15 dark:hover:border-cyan-500",
    iconBox: "bg-cyan-100 text-cyan-600 ring-cyan-200/60 dark:bg-cyan-900/40 dark:text-cyan-300 dark:ring-cyan-500/20",
    link: "text-cyan-700 dark:text-cyan-300",
  },
  lime: {
    bar: "from-lime-500 to-green-500",
    hover: "hover:border-lime-400 hover:shadow-lime-500/15 dark:hover:border-lime-500",
    iconBox: "bg-lime-100 text-lime-700 ring-lime-200/60 dark:bg-lime-900/40 dark:text-lime-300 dark:ring-lime-500/20",
    link: "text-lime-700 dark:text-lime-300",
  },
};

const homeCards = {
  netops: {
    icon: '<rect x="4" y="4" width="16" height="5" rx="1.2"/><rect x="4" y="14" width="16" height="5" rx="1.2"/><circle cx="7.5" cy="6.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="7.5" cy="16.5" r="0.9" fill="currentColor" stroke="none"/>',
  },
  topology: {
    icon: '<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="19" r="2.2"/><circle cx="19" cy="19" r="2.2"/><path d="M12 7.2V13m0 0L6.5 17m5.5-4l5.5 4"/>',
  },
  sla: {
    icon: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  },
  invoice: {
    icon: '<path d="M7 3h10a1 1 0 011 1v16l-2.5-1.5L13 20l-1.5-1.5L10 20l-2.5-1.5L5 20V4a1 1 0 012-1z"/><path d="M8.5 8h7M8.5 11.5h7M8.5 15h4"/>',
  },
  vault: {
    icon: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 118 0v3m-4 4v3"/>',
  },
  poe: {
    icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h2v2H7zm0 4h2v2H7zm4-4h2v2h-2zm0 4h2v2h-2zm4-4h2m-2 4h2m-2 2h2"/>',
  },
  ups: {
    icon: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6m-3 3-2 4h3l-1 3"/>',
  },
};

export default {
  name: "HomeView",
  mounted() {
    const existing = document.querySelector('script[data-json-ld="person"], script[data-seo-schema="person"]');
    if (existing) existing.remove();
    const schema = {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": "https://www.obkworks.tr/#person",
      name: "Omid Bolandy Natag",
      alternateName: ["امید بلندی نتاج", "obkworks"],
      image: `https://www.obkworks.tr${logoImg}`,
      url: "https://www.obkworks.tr",
      sameAs: [
        "https://github.com/omidbolandy",
        "https://www.linkedin.com/in/omid-bolandy",
        "https://t.me/obkWorksBot",
        "https://automation.obkworks.tr",
        "https://docs.obkworks.tr",
        "https://downloads.obkworks.tr",
        "https://company.obkworks.tr",
        "https://store.obkworks.tr",
        "https://helpdesk.obkworks.tr",
        "https://topology.obkworks.tr",
        "https://sla.obkworks.tr",
        "https://netops.obkworks.tr",
        "https://invoice.obkworks.tr",
        "https://hub.obkworks.tr",
        "https://vault.obkworks.tr",
        "https://poe.obkworks.tr",
        "https://ups.obkworks.tr",
      ],
      jobTitle: "Network Specialist & Frontend Developer",
      knowsAbout: [
        "Cisco Networking",
        "Windows Server",
        "Vue.js",
        "Tailwind CSS",
        "IT Infrastructure"
      ]
    };
    const webPageSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.obkworks.tr/#webpage",
      url: "https://www.obkworks.tr",
      name: "obkworks | Omid Bolandy Natag - Network Specialist & Frontend Developer",
      inLanguage: this.$i18n.locale === "fa" ? "fa-IR" : "en-US",
      isPartOf: { "@id": "https://www.obkworks.tr/#website" },
      about: { "@id": "https://www.obkworks.tr/#person" },
      primaryImageOfPage: `https://www.obkworks.tr${logoImg}`,
    };
    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://www.obkworks.tr/#website",
      url: "https://www.obkworks.tr",
      name: "obkworks",
      publisher: { "@id": "https://www.obkworks.tr/#person" },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://www.obkworks.tr/Articles?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    };
    const existingWebPage = document.querySelector('script[data-seo-schema="webpage"]');
    if (existingWebPage) existingWebPage.remove();
    const existingWebSite = document.querySelector('script[data-seo-schema="website"]');
    if (existingWebSite) existingWebSite.remove();

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-schema', 'person');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    const webPageScript = document.createElement('script');
    webPageScript.type = 'application/ld+json';
    webPageScript.setAttribute('data-seo-schema', 'webpage');
    webPageScript.textContent = JSON.stringify(webPageSchema);
    document.head.appendChild(webPageScript);

    const webSiteScript = document.createElement('script');
    webSiteScript.type = 'application/ld+json';
    webSiteScript.setAttribute('data-seo-schema', 'website');
    webSiteScript.textContent = JSON.stringify(websiteSchema);
    document.head.appendChild(webSiteScript);
  },
  data() {
    return {
      copied: false,
    };
  },
  computed: {
    localizedTools() {
      return externalTools.map((tool) => ({
        ...tool,
        title: localizeField(tool.title, this.$i18n.locale),
        shortName: localizeField(tool.shortName, this.$i18n.locale),
        description: localizeField(tool.description, this.$i18n.locale),
      }));
    },
  },
  methods: {
    cardStyle(id) {
      const color = externalTools.find((tool) => tool.id === id)?.color;
      return {
        ...(colorStyles[color] || colorStyles.blue),
        ...(homeCards[id] || homeCards.invoice),
      };
    },
    async copyEmail(text) {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const textArea = document.createElement("textarea");
          textArea.value = text;
          textArea.style.position = "fixed";
          textArea.style.left = "-999999px";
          textArea.style.top = "-999999px";
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand("copy");
          textArea.remove();
        }
        this.copied = true;
        setTimeout(() => {
          this.copied = false;
        }, 1800);
      } catch (err) {
        console.error(err);
      }
    },
  },
};
</script>