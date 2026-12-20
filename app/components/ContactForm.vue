<script setup lang="ts">
// Plain HTML form that posts straight to Web3Forms, which emails the message to Tyler.
// No JavaScript needed. The access key is public by design: it can only send to his inbox.
import site from '~/data/site.json'
const field = 'mt-1.5 block w-full rounded-lg border border-cedar/60 bg-umber/40 px-4 py-3 text-paper placeholder:text-dim/70 focus:border-marquee focus:outline-none focus:ring-2 focus:ring-marquee/40'
</script>

<template>
  <form v-if="site.web3formsKey" action="https://api.web3forms.com/submit" method="POST" class="no-print space-y-4" aria-label="Contact form">
    <input type="hidden" name="access_key" :value="site.web3formsKey">
    <input type="hidden" name="subject" value="New message from tylerparkerdev.com">
    <input type="hidden" name="from_name" value="tylerparkerdev.com">
    <!-- Spam trap: people never see or tick this box -->
    <input type="checkbox" name="botcheck" class="hidden" style="display:none" tabindex="-1" autocomplete="off">
    <div class="grid gap-4 sm:grid-cols-2">
      <label class="block text-sm font-medium text-ember">Name
        <input type="text" name="name" required autocomplete="name" maxlength="120" :class="field">
      </label>
      <label class="block text-sm font-medium text-ember">Email
        <input type="email" name="email" required autocomplete="email" maxlength="200" :class="field">
      </label>
    </div>
    <label class="block text-sm font-medium text-ember">Message
      <textarea name="message" required rows="5" maxlength="5000" :class="field" />
    </label>
    <button type="submit" class="rounded-full bg-marquee px-6 py-3 font-medium text-ink transition hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marquee">Send message</button>
  </form>
</template>
