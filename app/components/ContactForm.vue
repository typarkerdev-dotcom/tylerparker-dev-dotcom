<script setup lang="ts">
// Plain HTML form that posts straight to Web3Forms, which emails the message to Tyler.
// The access key is public by design: it can only send to his inbox.
import site from '~/data/site.json'
</script>

<template>
  <form v-if="site.web3formsKey" action="https://api.web3forms.com/submit" method="POST" aria-label="Contact form">
    <input type="hidden" name="access_key" :value="site.web3formsKey">
    <input type="hidden" name="subject" value="New message from tylerparkerdev.com">
    <input type="hidden" name="from_name" value="tylerparkerdev.com">
    <!-- Spam trap: people never see or tick this box -->
    <input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">
    <label class="sr-only" for="cf-name">Name</label>
    <input id="cf-name" type="text" name="name" placeholder="Name" required autocomplete="name" maxlength="120">
    <label class="sr-only" for="cf-email">Email</label>
    <input id="cf-email" type="email" name="email" placeholder="Email" required autocomplete="email" maxlength="200">
    <label class="sr-only" for="cf-message">Message</label>
    <textarea id="cf-message" name="message" placeholder="Message" required maxlength="5000" />
    <button class="btn solid" type="submit">Send message</button>
  </form>
</template>
