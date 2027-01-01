<template>
  <footer class="bg-gray-100 dark:bg-[#1a2030] rounded-2xl mx-4 relative">
    <div class="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8 sm:mx-8">
      <div class="mx-0 mb-8 md:mx-5 md:flex md:justify-between"
        :class="$i18n.locale === 'fa' ? 'md:mr-0 lg:mr-0 xl:mr-5' : 'md:ml-0 lg:ml-0 xl:ml-5'">

        <div class="mx-auto mb-12 w-full shrink-0 md:mx-0 md:mb-0 md:w-auto md:max-w-xs">
          <!-- Logo -->
          <router-link
            to="/"
            :dir="$i18n.locale === 'fa' ? 'rtl' : 'ltr'"
            class="flex items-center shrink-0 min-w-0 gap-2 transition-all duration-200 w-fit max-[425px]:mx-auto max-[425px]:justify-center">
            <img
              src="/src/assets/obk-Logo-2.webp"
              class="w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full shrink-0"
              alt="obkProject Logo"/>
            <span class="h-5 sm:h-6 md:h-7 w-[1.5px] bg-gray-400 dark:bg-gray-500 shrink-0"></span>
            <span
              class="self-center whitespace-nowrap font-semibold hidden min-[280px]:inline text-xs sm:text-sm md:text-base lg:text-xl text-gray-900 dark:text-white">
              {{ $t("appName") }}
            </span>
          </router-link>

          <p class="text-start leading-6 mt-3 max-sm:text-sm text-[0.9375rem] md:text-sm lg:text-[0.9375rem] text-gray-500 dark:text-gray-400"
            :class="$i18n.locale === 'fa' ? 'md:ml-14 lg:ml-0' : 'md:mr-16 lg:mr-0'">
            {{ $t("footer.tagline") }}
          </p>
          <div class="mx-auto mt-4 flex w-full justify-center sm:mx-0 sm:justify-start">
            <a
              href="https://hub.obkworks.tr"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="$t('ecosystemHub.button')"
              class="group relative inline-flex w-fit max-w-full items-center gap-2.5 overflow-hidden rounded-xl bg-teal-700 px-3 py-2.5 text-start text-xs font-semibold text-white shadow-md shadow-teal-950/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-800 hover:shadow-lg hover:shadow-teal-950/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-100 active:translate-y-0 dark:bg-sky-900 dark:shadow-sky-950/40 dark:hover:bg-sky-800 dark:hover:shadow-sky-950/60 dark:focus-visible:ring-sky-400 dark:focus-visible:ring-offset-[#1a2030] motion-reduce:transition-none sm:text-sm">
              <span class="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 ring-1 ring-white/20">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="3" />
                <circle cx="5" cy="5" r="1.5" />
                <circle cx="19" cy="5" r="1.5" />
                <circle cx="5" cy="19" r="1.5" />
                <circle cx="19" cy="19" r="1.5" />
                <path d="m9.9 9.9-3.8-3.8m7.9 3.8 3.8-3.8m-7.9 7.9-3.8 3.8m7.9-3.8 3.8 3.8" />
              </svg>
              </span>
              <span class="relative min-w-0 flex-1">
                <span class="block break-words">{{ $t('ecosystemHub.button') }}</span>
                <span class="mt-0.5 hidden text-[11px] font-medium text-white/75 sm:block">{{ $t('ecosystemHub.detail') }}</span>
              </span>
              <svg class="relative hidden h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 motion-reduce:transition-none sm:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M14 4h6v6m-11 3L20 4" />
                <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
              </svg>
            </a>
          </div>
        </div>

      <hr class="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-4" />

        <!-- quickAccess -->
        <div
          class="flex flex-col items-center text-center md:items-start md:text-start shrink-0"
          :class="$i18n.locale === 'fa' ? 'md:ml-10 md:mr-6 lg:mr-40 xl:mr-96' : 'md:mr-16 md:ml-6 lg:ml-40 xl:ml-96'">
          <h3 class="mb-2 md:mb-3 text-md font-bold text-gray-900 uppercase dark:text-white whitespace-nowrap">
            {{ $t("footer.quickAccess") }}
          </h3>
          <ul class="text-gray-500 dark:text-gray-400 font-medium">
            <li class="mb-1.5 md:mb-2">
              <router-link class="hover:underline" to="/">{{ $t("nav.home") }}</router-link>
            </li>
            <li class="mb-1.5 md:mb-2">
              <router-link class="hover:underline" to="/Projects">{{ $t("nav.projects") }}</router-link>
            </li>
            <li class="mb-1.5 md:mb-2">
              <router-link class="hover:underline" to="/Tools">{{ $t("nav.tools") }}</router-link>
            </li>
            <li class="mb-1.5 md:mb-2">
              <router-link class="hover:underline" to="/wordpress">{{ $t("nav.wordpress") }}</router-link>
            </li>
            <li class="mb-1.5 md:mb-2">
              <router-link class="hover:underline" to="/Articles">{{ $t("nav.articles") }}</router-link>
            </li>
            <li class="mb-1.5 md:mb-2">
              <router-link class="hover:underline" to="/contact">{{ $t("nav.contact") }}</router-link>
            </li>
            <li class="mb-1.5 md:mb-2">
              <button
                @click="openModal"
                :class="$i18n.locale === 'en' ? 'max-sm:mx-auto' : ''"
                class="relative overflow-hidden group rounded-lg py-0.5 -ms-1 px-1 text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1.5 transition-colors">
                <span class="absolute top-0 -left-[100%] w-full h-full rounded-lg bg-gradient-to-r from-transparent via-amber-200/60 dark:via-white/30 to-transparent transition-all duration-700 group-hover:left-[100%] pointer-events-none"></span>

                <span>{{ $t("donate.button") }}</span>
              </button>
            </li>
          </ul>
        </div>

        <!-- toolsAccess -->
        <div
          class="flex flex-col items-center text-center md:items-start md:text-start mt-8 md:mt-0 shrink-0"
          :class="$i18n.locale === 'fa' ? 'md:ml-16 md:mr-1 lg:ml-16 lg:mr-1 xl:ml-10 xl:mr-10' : 'md:mr-16 md:ml-1 lg:mr-16 lg:ml-1 xl:mr-10 xl:ml-10'">
          <h3 class="mb-2 md:mb-3 text-md font-bold text-gray-900 uppercase dark:text-white whitespace-nowrap">
            {{ $t("footer.toolsAccess") }}
          </h3>
          <ul class="text-gray-500 dark:text-gray-400 font-medium">
            <li class="mb-1.5 md:mb-2">
              <a href="https://netops.obkworks.tr" target="_blank" rel="noopener noreferrer" class="hover:underline">{{ $t("footer.tools.netops") }}</a>
            </li>
            <li class="mb-1.5 md:mb-2">
              <a href="https://topology.obkworks.tr" target="_blank" rel="noopener noreferrer" class="hover:underline">{{ $t("footer.tools.topology") }}</a>
            </li>
            <li class="mb-1.5 md:mb-2">
              <a href="https://sla.obkworks.tr" target="_blank" rel="noopener noreferrer" class="hover:underline">{{ $t("footer.tools.sla") }}</a>
            </li>
            <li class="mb-1.5 md:mb-2">
              <a href="https://invoice.obkworks.tr" target="_blank" rel="noopener noreferrer" class="hover:underline">{{ $t("footer.tools.invoice") }}</a>
            </li>
            <li class="mb-1.5 md:mb-2">
              <a href="https://vault.obkworks.tr" target="_blank" rel="noopener noreferrer" class="hover:underline">{{ $t("footer.tools.vault") }}</a>
            </li>
            <li class="mb-1.5 md:mb-2">
              <a href="https://poe.obkworks.tr" target="_blank" rel="noopener noreferrer" class="hover:underline">{{ $t("footer.tools.poe") }}</a>
            </li>
            <li class="mb-1.5 md:mb-2">
              <a href="https://ups.obkworks.tr" target="_blank" rel="noopener noreferrer" class="hover:underline">{{ $t("footer.tools.ups") }}</a>
            </li>
          </ul>
        </div>
      </div>
      
      <hr class="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-4" />

      <!-- copyright & contact -->
      <div class="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-0 px-4 sm:px-8 md:px-10 text-center"
        :class="$i18n.locale === 'fa' ? 'md:ml-6 lg:ml-6 xl:ml-0' : 'md:mr-6 lg:mr-6 xl:mr-0'">
        <span class="text-sm max-[425px]:text-xs max-[375px]:text-[11px] md:text-xs lg:text-sm text-gray-500 dark:text-gray-400">
          {{ $t("footer.copyright", { year: currentYear }) }}
        </span>

        <!-- status + separator + social icons, grouped together from sm up -->
        <div class="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-0 md:ms-6 lg:ms-0">
            <!-- Status -->
          <a
            href="https://status.obkworks.tr"
            target="_blank"
            rel="noopener noreferrer"
            :title="$t('home.contact.statusText')"
            class="flex items-center gap-1.5 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
            <span class="relative flex h-2 w-2 shrink-0">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span class="relative inline-flex h-2 w-2 rounded-full bg-sky-500"></span>
            </span>
            <span class="text-xs max-[375px]:text-[10px] font-medium whitespace-nowrap">
              {{ $t("home.contact.statusText") }}
            </span>
          </a>

          <!-- separator (only from sm up) -->
          <span class="hidden sm:inline-block h-4 w-px bg-gray-300 dark:bg-gray-700 mx-5 lg:mx-7" aria-hidden="true"></span>

          <div class="flex items-center justify-center">
            <!-- Gmail -->
            <a href="mailto:omidbolandy@gmail.com" class="text-gray-500 hover:text-gray-900 dark:hover:text-white">
              <svg class="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                viewBox="0 0 24 24">
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 2v.4l-8 6-8-6V6h16Zm-16 12V8.9l7.4 5.55a1 1 0 0 0 1.2 0L20 8.9V18H4Z" />
              </svg>
              <span class="sr-only">{{ $t("home.contact.gmail") }}</span>
            </a>

            <!-- GitHub -->
            <a href="https://www.github.com/omidbolandy" target="_blank" rel="noopener noreferrer" class="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-7">
              <svg class="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                viewBox="0 0 20 20">
                <path fill-rule="evenodd"
                  d="M10 .333A9.911 9.911 0 0 0 6.866 19.65c.5.092.678-.215.678-.477 0-.237-.01-1.017-.014-1.845-2.757.6-3.338-1.169-3.338-1.169a2.627 2.627 0 0 0-1.1-1.451c-.9-.615.07-.6.07-.6a2.084 2.084 0 0 1 1.518 1.021 2.11 2.11 0 0 0 2.884.823c.044-.503.268-.973.63-1.325-2.2-.25-4.516-1.1-4.516-4.9A3.832 3.832 0 0 1 4.7 7.068a3.56 3.56 0 0 1 .095-2.623s.832-.266 2.726 1.016a9.409 9.409 0 0 1 4.962 0c1.89-1.282 2.717-1.016 2.717-1.016.366.83.402 1.768.1 2.623a3.827 3.827 0 0 1 1.02 2.659c0 3.807-2.319 4.644-4.525 4.889a2.366 2.366 0 0 1 .673 1.834c0 1.326-.012 2.394-.012 2.72 0 .263.18.572.681.475A9.911 9.911 0 0 0 10 .333Z"
                  clip-rule="evenodd" />
              </svg>
              <span class="sr-only">{{ $t("home.contact.github") }}</span>
            </a>

            <!-- Telegram -->
            <a href="https://t.me/obkWorksBot" target="_blank" rel="noopener noreferrer" class="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-7">
              <svg class="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                viewBox="0 0 24 24">
                <path d="M21.8 3.2 18.6 20c-.24 1.18-.88 1.47-1.78.92l-4.92-3.63-2.37 2.28c-.26.26-.48.48-.98.48l.35-5.01 9.12-8.24c.4-.35-.09-.55-.62-.2L6.12 13.75 1.28 12.24c-1.05-.33-1.07-1.05.22-1.55L20.43 3.3c.87-.32 1.63.21 1.37 1.9Z"/>
              </svg>
              <span class="sr-only">Telegram</span>
            </a>

            <!-- LinkedIn -->
            <a
              href="https://www.linkedin.com/in/omid-bolandy"
              target="_blank"
              rel="noopener noreferrer"
              class="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-7">
              <svg
                class="w-4 h-4"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 20 20">
                <path
                  fill-rule="evenodd"
                  d="M16.333 1H3.667C2.193 1 1 2.193 1 3.667v12.666C1 17.807 2.193 19 3.667 19h12.666c1.474 0 2.667-1.193 2.667-2.667V3.667C19 2.193 17.807 1 16.333 1ZM6.002 16.002H3.335V7.335h2.667v8.667ZM4.668 6.135a1.534 1.534 0 1 1 0-3.068 1.534 1.534 0 0 1 0 3.068ZM16.668 16.002h-2.667v-4.175c0-1.002-.018-2.29-1.396-2.29-1.397 0-1.611 1.092-1.611 2.218v4.247H8.327V7.335h2.56v1.184h.036c.356-.675 1.226-1.387 2.525-1.387 2.702 0 3.2 1.778 3.2 4.092v4.778Z"
                  clip-rule="evenodd"/>
              </svg>
              <span class="sr-only">{{ $t("home.contact.linkedin") }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- DONATE MODAL -->
    <Transition name="fade">
      <div
        v-if="isModalOpen"
        class="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-black/75 backdrop-blur-sm overflow-y-auto px-4 py-10 sm:py-6"
        @click.self="closeModal">
        <div class="relative w-full max-w-4xl my-auto bg-white dark:bg-[#1a2030] rounded-3xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700 transition-colors">

          <!-- Close button (X) -->
          <button
            @click="closeModal"
            class="absolute top-4 end-4 z-10 p-2 text-gray-400 hover:text-gray-700 dark:hover:text-white bg-gray-100 dark:bg-gray-800 rounded-full transition-colors"
            title="Esc">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>

          <!-- Modal Header -->
          <div class="text-center pt-8 pb-4 px-8 sm:px-12 border-b border-gray-100 dark:border-gray-800">
            <h2 class="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white flex items-center justify-center gap-2">
              {{ $t("donate.title") }}
            </h2>
            <p class="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-lg mx-auto leading-relaxed">
              {{ $t("donate.description") }}
            </p>
          </div>

          <!-- Modal body (two columns with synchronized alignment) -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 lg:p-8 items-stretch">

            <!-- Right: Cafe Ted (Rial-based / inside Iran) -->
            <div class="flex flex-col justify-between p-6 bg-amber-50/60 dark:bg-amber-950/20 rounded-2xl border border-amber-200/80 dark:border-amber-900/40 h-full">
              <div class="flex flex-col items-center text-center w-full">

                <!-- Badge & Switch area space holder for alignment -->
                <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 rounded-full text-xs font-bold mb-3">
                  <span>🇮🇷</span> {{ $t("donate.domesticTitle") }}
                </div>

                <!-- Empty space element to align with Crypto network buttons -->
                <div class="h-[38px] mb-3"></div>

                <!-- Title & Subtitle with min-height -->
                <div class="min-h-[64px] flex flex-col justify-center mb-4">
                  <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {{ $t("donate.domesticName") }}
                  </h3>
                  <p class="text-xs text-gray-500 dark:text-gray-400">
                    {{ $t("donate.domesticDesc") }}
                  </p>
                </div>

                <!-- QR Code Box -->
                <div
                  @click="copyToClipboard(coffeeteUrl, $t('donate.domesticName'))"
                  class="group relative inline-block p-3 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 cursor-pointer transition-transform hover:scale-105 mb-4"
                  :title="$t('donate.domesticName') + ' - ' + $t('donate.clickToCopy')">
                  <img :src="coffeeteQrImage" alt="Coffeete QR Code" class="w-40 h-40 object-contain mx-auto rounded-lg" />
                  <div class="absolute inset-0 bg-black/60 rounded-xl opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-medium transition-opacity">
                    {{ $t("donate.copyLink") }}
                  </div>
                </div>

                <!-- Coffeete Link Box -->
                <div class="w-full bg-white dark:bg-gray-800 p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-between gap-2">
                  <span class="text-xs font-mono text-gray-600 dark:text-gray-300 break-all whitespace-normal sm:whitespace-nowrap sm:truncate dir-ltr" :title="coffeeteUrl">
                    {{ coffeeteUrl }}
                  </span>
                  <button
                    @click="copyToClipboard(coffeeteUrl, 'Coffeete')"
                    class="shrink-0 px-3 py-1.5 text-xs font-medium bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors flex items-center gap-1">
                    <span>{{ $t("donate.copy") }}</span>
                  </button>
                </div>
              </div>

              <a
                :href="coffeeteUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full mt-4 py-2.5 px-4 text-center text-xs font-bold text-amber-900 bg-amber-200 hover:bg-amber-300 dark:bg-amber-800/80 dark:text-amber-100 dark:hover:bg-amber-700 rounded-xl transition-colors">
                {{ $t("donate.directLink") }}
              </a>
            </div>

            <!-- Left: Crypto / International -->
            <div class="flex flex-col justify-between p-6 bg-sky-50/60 dark:bg-sky-950/20 rounded-2xl border border-sky-200/80 dark:border-sky-900/40 h-full">
              <div class="flex flex-col items-center text-center w-full">

                <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-300 rounded-full text-xs font-bold mb-3">
                  <span>🌐</span> {{ $t("donate.cryptoTitle") }}
                </div>

                <!-- High visibility Network Toggle Buttons -->
                <div class="grid grid-cols-3 gap-1 p-1 mb-3 w-full rounded-xl bg-sky-200/80 dark:bg-sky-900/80 border border-sky-300 dark:border-sky-700">
                  <button
                    type="button"
                    @click="cryptoNetwork = 'tron'"
                    :class="[
                      'px-1 py-1.5 text-[11px] sm:text-xs font-extrabold rounded-lg transition-all duration-200 text-center',
                      cryptoNetwork === 'tron'
                        ? 'bg-sky-600 text-white dark:bg-sky-400 dark:text-gray-950 shadow-md scale-105'
                        : 'text-sky-800 dark:text-sky-200 hover:bg-sky-300/60 dark:hover:bg-sky-800/80'
                    ]">
                    <span class="sm:hidden">TRC20</span>
                    <span class="hidden sm:inline">Tron (TRC20)</span>
                  </button>
                  <button
                    type="button"
                    @click="cryptoNetwork = 'bnb'"
                    :class="[
                      'px-1 py-1.5 text-[11px] sm:text-xs font-extrabold rounded-lg transition-all duration-200 text-center',
                      cryptoNetwork === 'bnb'
                        ? 'bg-sky-600 text-white dark:bg-sky-400 dark:text-gray-950 shadow-md scale-105'
                        : 'text-sky-800 dark:text-sky-200 hover:bg-sky-300/60 dark:hover:bg-sky-800/80'
                    ]">
                    <span class="sm:hidden">BEP20</span>
                    <span class="hidden sm:inline">Binance (BEP20)</span>
                  </button>
                  <button
                    type="button"
                    @click="cryptoNetwork = 'solana'"
                    :class="[
                      'px-1 py-1.5 text-[11px] sm:text-xs font-extrabold rounded-lg transition-all duration-200 text-center',
                      cryptoNetwork === 'solana'
                        ? 'bg-sky-600 text-white dark:bg-sky-400 dark:text-gray-950 shadow-md scale-105'
                        : 'text-sky-800 dark:text-sky-200 hover:bg-sky-300/60 dark:hover:bg-sky-800/80'
                    ]">
                    <span class="sm:hidden">SPL</span>
                    <span class="hidden sm:inline">Solana (SPL)</span>
                  </button>
                </div>

                <!-- Title & Subtitle with matching min-height -->
                <div class="min-h-[64px] flex flex-col justify-center mb-4">
                  <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {{ cryptoTitle }}
                  </h3>
                  <p class="text-xs text-gray-500 dark:text-gray-400">
                    {{ cryptoSubtitle }}
                  </p>
                </div>

                <!-- QR Code Box -->
                <div
                  @click="copyToClipboard(cryptoAddress, cryptoTitle)"
                  class="group relative inline-block p-3 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 cursor-pointer transition-transform hover:scale-105 mb-4"
                  :title="cryptoTitle + ' - ' + $t('donate.clickToCopy')">
                  <img
                    :src="cryptoQrImage"
                    :alt="cryptoAltText"
                    class="w-40 h-40 object-contain mx-auto rounded-lg" />
                  <div class="absolute inset-0 bg-black/60 rounded-xl opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-medium transition-opacity">
                    {{ $t("donate.copyAddress") }}
                  </div>
                </div>

                <!-- Copy Address Box -->
                <div class="w-full bg-white dark:bg-gray-800 p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-between gap-2">
                  <span class="text-xs font-mono text-gray-600 dark:text-gray-300 break-all whitespace-normal dir-ltr" :title="cryptoAddress">
                    {{ cryptoAddress }}
                  </span>
                  <button
                    @click="copyToClipboard(cryptoAddress, cryptoTitle)"
                    class="shrink-0 px-3 py-1.5 text-xs font-medium bg-sky-600 hover:bg-sky-700 text-white rounded-lg transition-colors flex items-center gap-1">
                    <span>{{ $t("donate.copy") }}</span>
                  </button>
                </div>
              </div>

              <!-- Warning text aligned with direct link button height -->
              <div class="w-full mt-4 p-2 text-center text-[11px] text-sky-800 dark:text-sky-300 bg-sky-100/70 dark:bg-sky-900/40 rounded-xl min-h-[42px] flex items-center justify-center">
                ⚠️ {{ cryptoWarning }}
              </div>
            </div>
          </div>

          <!-- Modal Footnote -->
          <div class="text-center pb-6 pt-2 px-6">
            <span class="text-xs text-gray-400 dark:text-gray-500">
              {{ $t("donate.footerNote") }}
            </span>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Successful copy toast message -->
    <Transition name="toast">
      <div
        v-if="toastMessage"
        class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-xs font-medium rounded-full shadow-lg flex items-center gap-2 border border-gray-700 dark:border-gray-300">
        <span>✅</span>
        <span>{{ toastMessage }} {{ $t("donate.copiedToast") }}</span>
      </div>
    </Transition>
  </footer>
</template>

<script>
import binanceQr from "@/assets/Donate/Binance.webp";
import tronQr from "@/assets/Donate/Tron.webp";
import coffeeteQr from "@/assets/Donate/Coffeete-QRCode-obkdev.png";
import solanaQr from "@/assets/Donate/solana.webp";

export default {
  name: "AppFooter",
  data() {
    return {
      isModalOpen: false,
      toastMessage: "",
      coffeeteUrl: "https://www.coffeete.ir/obkdev",
      cryptoNetwork: "bnb",
      cryptoAddressTron: "TA7EZq1AD2uN9UeWaEUnWnjYgjhSAwGMzM",
      cryptoAddressBnb: "0x530d4C4f0790f5F42b45f5Ab928f4eF319c3c04E",
      cryptoAddressSolana: "7NXCAVeZvpj9jGDZYtTuwXwE5vJyLV3HWB7Qpm1i7Rp6",
      coffeeteQrImage: coffeeteQr,
    };
  },
  methods: {
    openModal() {
      this.isModalOpen = true;
      window.addEventListener("keydown", this.handleKeyDown);
      window.dispatchEvent(new CustomEvent("modal-toggle", { detail: true }));
    },
    closeModal() {
      this.isModalOpen = false;
      window.removeEventListener("keydown", this.handleKeyDown);
      window.dispatchEvent(new CustomEvent("modal-toggle", { detail: false }));
    },
    handleKeyDown(event) {
      if (event.key === "Escape") {
        this.closeModal();
      }
    },
    async copyToClipboard(text, label) {
      try {
        await navigator.clipboard.writeText(text);
        this.showToast(label);
      } catch (err) {
        console.error("Copy error:", err);
      }
    },
    showToast(label) {
      this.toastMessage = label;
      setTimeout(() => {
        this.toastMessage = "";
      }, 3000);
    },
  },
  computed: {
    currentYear() {
      return new Date().getFullYear();
    },
    cryptoAddress() {
      if (this.cryptoNetwork === "bnb") return this.cryptoAddressBnb;
      if (this.cryptoNetwork === "solana") return this.cryptoAddressSolana;
      return this.cryptoAddressTron;
    },
    cryptoQrImage() {
      if (this.cryptoNetwork === "bnb") return binanceQr;
      if (this.cryptoNetwork === "solana") return solanaQr;
      return tronQr;
    },
    cryptoTitle() {
      if (this.cryptoNetwork === "bnb") return this.$t("donate.crypto.bnb.title");
      if (this.cryptoNetwork === "solana") return this.$t("donate.crypto.solana.title");
      return this.$t("donate.crypto.tron.title");
    },
    cryptoSubtitle() {
      if (this.cryptoNetwork === "bnb") return this.$t("donate.crypto.bnb.subtitle");
      if (this.cryptoNetwork === "solana") return this.$t("donate.crypto.solana.subtitle");
      return this.$t("donate.crypto.tron.subtitle");
    },
    cryptoWarning() {
      if (this.cryptoNetwork === "bnb") return this.$t("donate.crypto.bnb.warning");
      if (this.cryptoNetwork === "solana") return this.$t("donate.crypto.solana.warning");
      return this.$t("donate.crypto.tron.warning");
    },
    cryptoAltText() {
      if (this.cryptoNetwork === "bnb") return this.$t("donate.crypto.bnb.alt");
      if (this.cryptoNetwork === "solana") return this.$t("donate.crypto.solana.alt");
      return this.$t("donate.crypto.tron.alt");
    }
  },
  beforeUnmount() {
    window.removeEventListener("keydown", this.handleKeyDown);
  },
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 20px);
}

.dir-ltr {
  direction: ltr;
}
</style>