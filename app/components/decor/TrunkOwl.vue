<template>
  <div class="absolute inset-y-0 left-0 w-full">
    <div class="trunk absolute inset-y-0 left-0 w-10 2xl:w-14" />
    <svg viewBox="0 0 120 110" class="absolute left-3 top-[30%] w-[85%] 2xl:left-5">
      <!-- branch -->
      <path d="M0,92 Q50,86 118,96" fill="none" stroke="#4a3122" stroke-width="7" stroke-linecap="round" />
      <!-- owl -->
      <g transform="translate(40 18)">
        <path d="M6,14 L2,0 L14,9 Z M38,14 L42,0 L30,9 Z" fill="#6b4a32" />
        <ellipse cx="22" cy="42" rx="20" ry="30" fill="#6b4a32" />
        <ellipse cx="22" cy="50" rx="12" ry="18" fill="#8a6446" />
        <g class="owl-eyes">
          <circle cx="14" cy="26" r="7" fill="#e8d5b5" /><circle cx="30" cy="26" r="7" fill="#e8d5b5" />
          <circle cx="14" cy="26" r="3" fill="#1a110b" /><circle cx="30" cy="26" r="3" fill="#1a110b" />
        </g>
        <path d="M19,32 L22,38 L25,32 Z" fill="#ff8a5c" />
        <path d="M14,72 L12,76 M18,72 L18,77 M26,72 L26,77 M30,72 L32,76" stroke="#ff8a5c" stroke-width="2" stroke-linecap="round" />
      </g>
    </svg>
  </div>
</template>
