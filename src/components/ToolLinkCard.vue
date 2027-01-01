<template>
  <a :href="href" target="_blank" rel="noopener noreferrer"
    class="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200/70 bg-white/70 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 dark:border-gray-700/70 dark:bg-gray-900/60"
    :class="[colors.hoverBorder, colors.hoverShadow]">
    <!-- top gradient accent bar -->
    <span class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-80" :class="colors.bar"></span>

    <!-- decorative glow on hover -->
    <div
      class="pointer-events-none absolute -end-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
      :class="colors.glow"></div>

    <div class="relative z-10 flex items-start justify-between gap-3">
      <!-- icon -->
      <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ring-1 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
        :class="[colors.iconBg, colors.iconRing]">
        <!-- NetOps icon -->
        <svg v-if="icon === 'netops'" class="h-7 w-7" :class="colors.iconText" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <rect x="4" y="4" width="16" height="5" rx="1.2" />
          <rect x="4" y="14" width="16" height="5" rx="1.2" />
          <circle cx="7.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="7.5" cy="16.5" r="0.9" fill="currentColor" stroke="none" />
        </svg>
        <!-- Topology icon -->
        <svg v-else-if="icon === 'topology'" class="h-7 w-7" :class="colors.iconText" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="5" r="2.2" />
          <circle cx="5" cy="19" r="2.2" />
          <circle cx="19" cy="19" r="2.2" />
          <path d="M12 7.2V13m0 0L6.5 17m5.5-4l5.5 4" />
        </svg>
        
        <!-- SLA icon -->
        <svg v-else-if="icon === 'sla'" class="h-7 w-7" :class="colors.iconText" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </svg>
        <svg v-else-if="icon === 'vault'" class="h-7 w-7" :class="colors.iconText" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <rect x="4" y="10" width="16" height="11" rx="2" />
          <path d="M8 10V7a4 4 0 118 0v3m-4 4v3" />
        </svg>
        <svg v-else-if="icon === 'poe'" class="h-7 w-7" :class="colors.iconText" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M7 9h2v2H7zm0 4h2v2H7zm4-4h2v2h-2zm0 4h2v2h-2zm4-4h2m-2 4h2m-2 2h2" />
        </svg>
        <svg v-else-if="icon === 'ups'" class="h-7 w-7" :class="colors.iconText" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 7h6m-3 3-2 4h3l-1 3" />
        </svg>
        <!-- Invoice icon -->
        <svg v-else class="h-7 w-7" :class="colors.iconText" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M7 3h10a1 1 0 011 1v16l-2.5-1.5L13 20l-1.5-1.5L10 20l-2.5-1.5L5 20V4a1 1 0 012-1z" />
          <path d="M8.5 8h7M8.5 11.5h7M8.5 15h4" />
        </svg>
      </div>

      <!-- status badge -->
      <span class="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
        :class="colors.badge">
        <span class="relative flex h-1.5 w-1.5">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" :class="colors.dot"></span>
          <span class="relative inline-flex h-1.5 w-1.5 rounded-full" :class="colors.dot"></span>
        </span>
        {{ statusText }}
      </span>
    </div>

    <!-- title -->
    <h3 class="relative z-10 mt-5 text-lg font-bold text-gray-900 dark:text-white">
      {{ title }}
    </h3>

    <!-- description -->
    <p class="relative z-10 mt-2 flex-1 text-sm leading-6 text-gray-600 dark:text-gray-300">
      {{ description }}
    </p>

    <!-- footer: link text + floating circular action -->
    <div class="relative z-10 mt-5 flex items-center justify-between">
      <span class="text-sm font-semibold" :class="colors.link">
        {{ linkText }}
      </span>
      <span
        class="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-110 rtl:group-hover:-translate-x-1"
        :class="colors.bar">
        <svg class="h-4 w-4 rtl:rotate-180" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L20 12l-6.5 7.5M20 12H4" />
        </svg>
      </span>
    </div>
  </a>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  href: { type: String, required: true },
  linkText: { type: String, default: "Open tool" },
  statusText: { type: String, default: "Online" },
  icon: { type: String, default: "topology" },
  color: { type: String, default: "blue" },
});

// Full class strings are kept literal per color so Tailwind's scanner
// picks them up at build time (dynamic string interpolation would be purged).
const palette = {
  blue: {
    bar: "from-blue-500 to-sky-500",
    iconBg: "from-blue-100 to-sky-100 dark:from-blue-900/40 dark:to-sky-900/30",
    iconRing: "ring-blue-200/60 dark:ring-blue-500/20",
    iconText: "text-blue-600 dark:text-blue-300",
    hoverBorder: "hover:border-blue-400 dark:hover:border-blue-500",
    hoverShadow: "hover:shadow-xl hover:shadow-blue-500/15 dark:hover:shadow-blue-900/30",
    glow: "bg-blue-400/30",
    badge: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    dot: "bg-blue-500",
    link: "text-blue-700 dark:text-blue-300",
  },
  purple: {
    bar: "from-purple-500 to-fuchsia-500",
    iconBg: "from-purple-100 to-fuchsia-100 dark:from-purple-900/40 dark:to-fuchsia-900/30",
    iconRing: "ring-purple-200/60 dark:ring-purple-500/20",
    iconText: "text-purple-600 dark:text-purple-300",
    hoverBorder: "hover:border-purple-400 dark:hover:border-purple-500",
    hoverShadow: "hover:shadow-xl hover:shadow-purple-500/15 dark:hover:shadow-purple-900/30",
    glow: "bg-purple-400/30",
    badge: "bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
    dot: "bg-purple-500",
    link: "text-purple-700 dark:text-purple-300",
  },
  emerald: {
    bar: "from-emerald-500 to-teal-500",
    iconBg: "from-emerald-100 to-teal-100 dark:from-emerald-900/40 dark:to-teal-900/30",
    iconRing: "ring-emerald-200/60 dark:ring-emerald-500/20",
    iconText: "text-emerald-600 dark:text-emerald-300",
    hoverBorder: "hover:border-emerald-400 dark:hover:border-emerald-500",
    hoverShadow: "hover:shadow-xl hover:shadow-emerald-500/15 dark:hover:shadow-emerald-900/30",
    glow: "bg-emerald-400/30",
    badge: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    dot: "bg-emerald-500",
    link: "text-emerald-700 dark:text-emerald-300",
  },
  amber: {
    bar: "from-amber-500 to-orange-500",
    iconBg: "from-amber-100 to-orange-100 dark:from-amber-900/40 dark:to-orange-900/30",
    iconRing: "ring-amber-200/60 dark:ring-amber-500/20",
    iconText: "text-amber-600 dark:text-amber-300",
    hoverBorder: "hover:border-amber-400 dark:hover:border-amber-500",
    hoverShadow: "hover:shadow-xl hover:shadow-amber-500/15 dark:hover:shadow-amber-900/30",
    glow: "bg-amber-400/30",
    badge: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    dot: "bg-amber-500",
    link: "text-amber-700 dark:text-amber-300",
  },
  rose: {
    bar: "from-rose-500 to-pink-500",
    iconBg: "from-rose-100 to-pink-100 dark:from-rose-900/40 dark:to-pink-900/30",
    iconRing: "ring-rose-200/60 dark:ring-rose-500/20",
    iconText: "text-rose-600 dark:text-rose-300",
    hoverBorder: "hover:border-rose-400 dark:hover:border-rose-500",
    hoverShadow: "hover:shadow-xl hover:shadow-rose-500/15 dark:hover:shadow-rose-900/30",
    glow: "bg-rose-400/30",
    badge: "bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
    dot: "bg-rose-500",
    link: "text-rose-700 dark:text-rose-300",
  },
  orange: {
    bar: "from-orange-500 to-amber-500",
    iconBg: "from-orange-100 to-amber-100 dark:from-orange-900/40 dark:to-amber-900/30",
    iconRing: "ring-orange-200/60 dark:ring-orange-500/20",
    iconText: "text-orange-600 dark:text-orange-300",
    hoverBorder: "hover:border-orange-400 dark:hover:border-orange-500",
    hoverShadow: "hover:shadow-xl hover:shadow-orange-500/15 dark:hover:shadow-orange-900/30",
    glow: "bg-orange-400/30",
    badge: "bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    dot: "bg-orange-500",
    link: "text-orange-700 dark:text-orange-300",
  },
  cyan: {
    bar: "from-cyan-500 to-teal-500",
    iconBg: "from-cyan-100 to-teal-100 dark:from-cyan-900/40 dark:to-teal-900/30",
    iconRing: "ring-cyan-200/60 dark:ring-cyan-500/20",
    iconText: "text-cyan-600 dark:text-cyan-300",
    hoverBorder: "hover:border-cyan-400 dark:hover:border-cyan-500",
    hoverShadow: "hover:shadow-xl hover:shadow-cyan-500/15 dark:hover:shadow-cyan-900/30",
    glow: "bg-cyan-400/30",
    badge: "bg-cyan-50 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
    dot: "bg-cyan-500",
    link: "text-cyan-700 dark:text-cyan-300",
  },
  lime: {
    bar: "from-lime-500 to-green-500",
    iconBg: "from-lime-100 to-green-100 dark:from-lime-900/40 dark:to-green-900/30",
    iconRing: "ring-lime-200/60 dark:ring-lime-500/20",
    iconText: "text-lime-700 dark:text-lime-300",
    hoverBorder: "hover:border-lime-400 dark:hover:border-lime-500",
    hoverShadow: "hover:shadow-xl hover:shadow-lime-500/15 dark:hover:shadow-lime-900/30",
    glow: "bg-lime-400/30",
    badge: "bg-lime-50 text-lime-800 dark:bg-lime-900/30 dark:text-lime-300",
    dot: "bg-lime-500",
    link: "text-lime-700 dark:text-lime-300",
  },
};

const colors = computed(() => palette[props.color] || palette.blue);
</script>