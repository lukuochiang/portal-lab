<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="shell site-footer__inner">
      <div class="site-footer__brand">
        <RouterLink to="/" class="wordmark">Dots<span class="wordmark__dot">.</span></RouterLink>
        <p>One dot at a time, explore the AI universe.</p>
      </div>

      <div class="site-footer__columns">
        <div class="site-footer__column">
          <h2>Explore</h2>
          <RouterLink to="/">Discover</RouterLink>
          <RouterLink :to="{ path: '/', hash: '#categories' }">Categories</RouterLink>
          <RouterLink :to="{ path: '/', hash: '#explore' }">All products</RouterLink>
        </div>
        <div class="site-footer__column">
          <h2>Skills</h2>
          <RouterLink to="/skills">Skill directory</RouterLink>
          <RouterLink to="/collections">Collections</RouterLink>
          <RouterLink to="/submit-skill">Submit a Skill</RouterLink>
        </div>
        <div class="site-footer__column">
          <h2>Site</h2>
          <RouterLink to="/about">About Dots</RouterLink>
          <RouterLink to="/submit">Submit a Product</RouterLink>
          <RouterLink to="/contact">Contact</RouterLink>
          <RouterLink to="/privacy">Privacy Policy</RouterLink>
        </div>
      </div>
    </div>
    <div class="shell site-footer__bottom">
      <span>© {{ year }} Dots</span>
      <span>dots.nastu.net</span>
    </div>
  </footer>
</template>
