<template>
  <!-- Toggle theme -->
  <div class="flex items-center space-x-3">
    <button
      @click="toggleTheme"
      :aria-pressed="isDark"
      aria-label="Toggle theme"
      class="h-9 w-9 max-[336px]:h-7 max-[336px]:w-7 flex items-center justify-center rounded-xl border border-gray-300 bg-white text-gray-900 transition hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
      title="Toggle theme">

      <!-- moon -->
      <span v-if="isDark">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 max-[336px]:w-4 max-[336px]:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      </span>

      <!-- sun -->
      <span v-else>
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 max-[336px]:w-4 max-[336px]:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line> <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line> <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line> <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line> <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      </span>
    </button>
  </div>
</template>

<script>
export default {
  name: "ThemeToggle",
  data() {
    return {
      isDark: false,
    };
  },
  mounted() {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") this.setDark(true);
  },
  methods: {
    setDark(val) {
      this.isDark = !!val;
      const el = document.documentElement;
      if (this.isDark) el.classList.add("dark");
      else el.classList.remove("dark");
      localStorage.setItem("theme", this.isDark ? "dark" : "light");
    },
    toggleTheme() {
      this.setDark(!this.isDark);
    },
  },
};
</script>

<style>
</style>