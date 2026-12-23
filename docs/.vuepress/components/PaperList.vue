<template>
  <div>
    <ol :class="['paper-list', featured ? 'selected-papers' : 'all-papers']">
      <li v-for="p in papers" :key="p.url" class="paper-entry">
        <button v-if="featured" class="paper-figure" type="button"
          :data-art="p.art" @mouseenter="onHover" @focus="onFocus" :aria-label="'Enlarge figure for ' + p.title" @click="showFigure(p, $event)">
          <span v-if="artwork[p.art]" class="paper-art" aria-hidden="true" v-html="artwork[p.art]"></span>
          <img v-else :src="$withBase('/img/research/' + p.art + '.svg')" alt="" width="200" height="116">
          <svg class="expand-symbol" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg>
        </button>
        <div class="paper-copy">
          <div v-if="featured" class="paper-kicker">
            <component :is="p.conference ? 'a' : 'span'" :href="p.conference" :title="p.venue" :class="['venue', { 'preprint': p.venue === 'Preprint' }]">{{ shortVenue(p) }} {{ p.year }}</component>
          </div>
          <a :href="paperLink(p)" class="paper-title">{{ p.title }}</a>
          <div class="paper-authors"><span v-for="(name, idx) in p.authors.split(', ')" :key="idx"><template v-if="idx">, </template><component :is="name.startsWith('Xiaoze Liu') ? 'strong' : 'span'">{{ name.replace('#', '') }}</component><sup v-if="name.endsWith('#')">#</sup></span></div>
          <div class="paper-resources">
            <template v-if="!featured">
              <component :is="p.conference ? 'a' : 'span'" :href="p.conference" :class="['full-venue',{ 'preprint':p.venue === 'Preprint' }]">{{ p.venue }}, {{ p.year }}.</component>
              <strong v-if="p.award" class="paper-award">{{ p.award }}</strong>
            </template>
            <a v-if="featured" :href="paperLink(p)"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2h7l4 4v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3q0-1 1-1ZM11 2v5h5M7 10h6m-6 3.5h5"/></svg>Paper</a>
            <a v-if="p.blog" :href="p.blog"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 4q4-1.5 8 1 4-2.5 8-1v12q-4-1.5-8 1-4-2.5-8-1ZM10 5v12"/></svg>Blog</a>
            <a v-if="p.code" :href="p.code"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m6 5-5 5 5 5m8-10 5 5-5 5M12 2 8 18"/></svg>{{ p.codeLabel || 'Code' }}</a>
            <a v-if="p.resources" :href="p.resources"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 6V4a1 1 0 0 1 1-1h5l2 2h7a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1ZM2 8h16"/></svg>Resources</a>
          </div>
        </div>
      </li>
    </ol>
    <dialog v-if="featured" ref="viewer" class="diagram-viewer" aria-labelledby="diagram-title" @close="restoreFocus" @click.self="$refs.viewer.close()">
      <div v-if="active" class="diagram-inner">
        <div class="diagram-head"><strong id="diagram-title">{{ active.title }}</strong>
          <button type="button" aria-label="Close figure" @click="$refs.viewer.close()"><svg width="19" height="19" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.7"><path d="m4 4 12 12M4 16 16 4"/></svg></button>
        </div>
        <a :href="figure" target="_blank" rel="noopener" aria-label="Open full-size figure"><img :src="figure" :alt="descriptions[active.art]"></a>
      </div>
    </dialog>
  </div>
</template>
<script>
import { loopFigures } from './illustrationMotion'
import publications from '../data/publications.json'
const descriptions = {
  vision: 'Training the visual codec, aligning models, and passing messages through a shared reference space.',
  proactive: 'A lightweight controller selects when to call the language agent and which context to supply.',
  mutual: 'Local rollouts, shared experience, tokenizer alignment, and policy updates in Mutual RL.',
  token: 'Using the same coefficients in donor and base embeddings can change a token’s salience.',
  suv: 'Dataset construction, regularized unlearning, and combining regularizers.',
  shield: 'Detecting copyrighted material, verifying its status, and guiding the model’s response.'
}
export default {
  props: { featured: Boolean, year: String },
  data () { return { active: null, descriptions } },
  computed: {
    artwork () { return PAPER_ILLUSTRATIONS },
    papers () { return publications.filter(p => this.featured ? p.art : p.year === this.year) },
    figure () { return this.active ? this.$withBase('/img/research/' + this.active.art + '.png') : '' }
  },
  mounted () {
    if (this.featured && window.IntersectionObserver && window.Element.prototype.getAnimations) {
      this.motion = loopFigures(this.$el)
    }
  },
  beforeDestroy () {
    if (this.motion) this.motion.destroy()
  },
  methods: {
    onHover (event) {
      if (this.motion && window.matchMedia('(hover: hover)').matches) this.motion.start(event.currentTarget)
    },
    onFocus (event) {
      if (this.motion && event.currentTarget.matches(':focus-visible')) this.motion.start(event.currentTarget)
    },
    paperLink (p) { return (this.featured && p.homeUrl) || p.url },
    shortVenue (p) {
      const match = p.venue.match(/\(([^)]+)\)$/)
      return match ? match[1] : p.venue
    },
    showFigure (paper, event) {
      if (this.motion) this.motion.cover(true)
      this.opener = event.currentTarget
      this.active = paper
      this.$nextTick(() => { this.$refs.viewer.showModal() })
    },
    restoreFocus () {
      this.active = null
      if (this.opener) this.opener.focus({ preventScroll: true })
      if (this.motion) this.motion.cover(false)
    }
  }
}
</script>
