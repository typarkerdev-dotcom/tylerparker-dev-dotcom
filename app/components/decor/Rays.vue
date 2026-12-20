<template>
  <svg viewBox="0 0 160 600" preserveAspectRatio="none" class="absolute inset-0 h-full w-full">
    <defs>
      <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffe2a8" stop-opacity=".55" />
        <stop offset="1" stop-color="#ffe2a8" stop-opacity="0" />
      </linearGradient>
    </defs>
    <polygon class="ray" points="120,0 150,0 70,600 20,600" fill="url(#ray)" />
    <polygon class="ray" style="animation-delay:-3s" points="155,0 168,0 120,600 95,600" fill="url(#ray)" />
    <polygon class="ray" style="animation-delay:-6s" points="85,0 100,0 10,520 -10,520" fill="url(#ray)" />
  </svg>
</template>
