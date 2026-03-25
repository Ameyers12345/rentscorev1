@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
}

html, body {
  background: #08111f;
  color: #edf5ff;
}

body {
  min-height: 100vh;
  background-image: radial-gradient(circle at top, rgba(87,226,255,0.12), transparent 24%), linear-gradient(180deg, #08111f 0%, #091426 36%, #08111f 100%);
}

* {
  border-color: rgba(255, 255, 255, 0.08);
}

.card {
  @apply rounded-3xl border border-white/10 bg-panel/90 shadow-glow backdrop-blur;
}

.badge {
  @apply inline-flex items-center rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand;
}

.input {
  @apply w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-brand/40 focus:bg-white/10;
}

.button-primary {
  @apply inline-flex items-center justify-center rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110;
}

.button-secondary {
  @apply inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10;
}
