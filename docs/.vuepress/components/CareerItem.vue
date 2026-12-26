<template>
  <div :class="['career-item', { 'career-school': school }]">
    <span class="career-mark" :class="'mark-' + logo" aria-hidden="true">
      <img :src="$withBase('/img/affiliations/' + logo + extension)" alt="" loading="lazy">
    </span>
    <div class="career-heading">
      <a v-if="url" class="career-org" :href="url">{{ org }}</a><strong v-else class="career-org">{{ org }}</strong>
      <div class="career-meta">
        <span class="career-role">{{ role }}</span>
        <span v-if="team" class="career-team">{{ team }}</span>
      </div>
    </div>
    <span class="career-dates">{{ dates }}</span>
    <div v-if="$slots.default" class="career-detail"><slot /></div>
  </div>
</template>
<script>
export default {
  props: {
    school: Boolean, logo: String, org: String, url: String,
    team: String, role: String, dates: String
  },
  computed: {
    extension () { return { neu: '.png', kanazawa: '.ico' }[this.logo] || '.svg' }
  }
}
</script>
