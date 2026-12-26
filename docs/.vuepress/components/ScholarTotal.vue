<template>
  <a :href="profile.source_url" class="scholar-total" :title="label" :aria-label="label">
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
      <path d="m2 9 10-5 10 5-10 5zM6 11v5q6 5 12 0v-5"/>
      <path d="M21 10v6" stroke="#a27320" />
    </svg>
    <span><b>{{ count }}</b> citations</span>
  </a>
</template>

<script>
import profile from '../public/scholar-citations.json'

export default {
  data () {
    const count = profile.citations.toLocaleString('en-US')
    return { profile, count, label: count + ' citations on Google Scholar' }
  }
}
</script>

<style>
.home .hero .scholar-total {
  display:inline-flex; align-items:center; gap:6px; margin:7px auto 0;
  color:var(--accent); font-size:15px; line-height:1.6; font-weight:470;
}
.scholar-total b {font-variant-numeric:tabular-nums; font-weight:650}
.home .hero .scholar-total:is(:hover,:focus-visible) {color:var(--hover);text-decoration:underline;text-underline-offset:3px}
.home .hero .scholar-total svg {margin-top:1px}
</style>
