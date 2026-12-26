// All coordinates are in the 240 x 140 illustration viewBox.
const soft = 'cubic-bezier(.36,0,.22,1)'
const rest = 'translate(0px, 0px) rotate(0deg) scale(1)'
const glide = 'cubic-bezier(.35,.06,.6,.94)'
const pose = (x, y, a = 0, s = 1) => 'translate(' + x + 'px,' + y + 'px) rotate(' + a + 'deg) scale(' + s + ')'
const trail = {strokeDashoffset:[14,-100], opacity:[0,1,1,0]}
const burst = {opacity:[0,.94,.6,0], transform:['scale(.7)','scale(1.2)','scale(1.55)','scale(1.95)']}
const marks = {opacity:[0,1,1,0],transform:['scale(.73)','scale(1)','scale(1.04)','scale(1.09)']}

const gestures = {
  vision (play, move) {
    move('.sender', [pose(-5,0,-4),pose(7,0,3,1.07),rest], 920)
    play('.signal', trail, 940, 245, 250, glide)
    play('.message', i => ({
      transform:[0, .25, .5, .75, 1].map(t =>
        pose(122*t, (i ? -1 : 1)*(28*t + 4*Math.sin(2*Math.PI*t)), 90*t, 1-.38*Math.sin(Math.PI*t))),
      opacity:[0,1,1,1,0]
    }), 950, 270, 245, glide)
    play('.wave', {transform:['scaleY(1)','scaleY(1.75)','scaleY(1)'], opacity:[.48,1,.48]}, 610, 210, 55)
    move('.receiver', [pose(7,0,3,1.12),pose(-2,0,-2,.98),rest], 785, 1040)
    play('.arrival', burst, 660, 1120)
    play('.receiver .pixel', {fill:['#75e2cb','#16aa90','#88dec9'],opacity:[.5,1,.75]}, 430, 1110, 15)
  },
  proactive (play, move) {
    move('.window-card', [pose(0,-10,-4,1.07),pose(0,1,1),rest], 750, 20, 155)
    play('.thread', {strokeDashoffset:[0,-28]}, 960)
    play('.signal', trail, 910, 140, 0, glide)
    play('.event-dot', {transform:[rest,pose(135,0)],opacity:[0,1,1,1,0]}, 810, 120, 0, glide)
    play('.ripple', {opacity:[0,1,.6,0], transform:['scale(1)','scale(3.3)']}, 700, 755)
    move('.reply', [pose(-3,5,-4,.84),pose(0,-7,5,1.2),pose(0,1,-3,.96),rest], 1040, 795)
    move('.spark', [pose(0,0,45,1.4),pose(0,0,90,1)], 800, 1000)
    play('.rays', marks, 620, 1150)
  },
  mutual (play, move) {
    // Cards travel in opposite directions along the two exchange arrows.
    play('.dispatch', i => {
      const sign = i ? -1 : 1
      const frames = []
      for (let k=0; k<=16; k++) {
        const t = k/16
        frames.push({
          transform:pose(sign*(72*t+138*t*t-90*t*t*t), -sign*78*t*(1-t), sign*(t-.5)*36, .75+.35*Math.sin(t*Math.PI)),
          opacity:Math.min(1, t*7, (1-t)*7)
        })
      }
      return frames
    }, 1260, 140, 210, glide)
    play('.signal', trail, 1260, 120, 210, glide)
    move('.exchange', [pose(0,-11,-7,1.1),pose(0,2,2),rest], 940, 270, 140)
    move('.model', [pose(0,4,0,.93),pose(0,-5,0,1.09),rest], 640, 1230, -130)
  },
  token (play, move) {
    play('.donor', {transform:['scale(1)','scale(2.2)','scale(1)'],opacity:[1,.35,1]}, 750)
    move('.coefficient', [pose(-5,-4,-10),pose(0,-17,0,1.25),pose(5,1,8),rest], 930, 110, 135)
    play('.signal', trail, 900, 300)
    const offsets = [0,.28,.46,.73,.86,1]
    const progress = [1,.12,.12,1.06,.97,1]
    play('.axis', progress.map((s,i)=>({offset:offsets[i],transform:'scale('+s+')'})), 1800, 0, 0, 'linear')
    play('.destination', progress.map((s,i)=>({offset:offsets[i],transform:pose((s-1)*27,(s-1)*-43,0,i===3?1.22:1)})), 1800, 0, 0, 'linear')
    play('.landing', burst, 620, 1250)
  },
  suv (play, move) {
    // The eraser passes over the selected lines before the clean copy appears.
    move('.eraser', [pose(-65,10,8,1.2),pose(-40,11,-3,1.2),pose(-62,17,9,1.2),pose(-35,16,-3,1.2),rest], 1470)
    play('.strike, .marked-lines, .highlight', {opacity:[1,1,.15,.04,.04,.04,1]}, 2040, 0, 0, glide)
    play('.crumb', i=>({transform:[rest,pose(-45+i*3,3),pose(-30+i*2,16,80,1.5),rest],opacity:[1,.25,1,0,1]}), 1350, 200, 75)
    play('.transfer', {strokeDashoffset:[28,-100],opacity:[0,1,1,0]}, 530, 1030)
    play('.new-lines', {transform:['scaleX(1)','scaleX(.02)','scaleX(.02)','scaleX(1)']}, 1210, 455, 0, glide)
    play('.clean', {fill:['#c5f3db','#51d99e','#c5f3db']}, 890, 1080)
    play('.bloom', burst, 580, 1330)
  },
  shield (play, move) {
    move('.lens', [pose(-35,-11,6,1.24),pose(-9,-11,-5,1.24),rest], 1450)
    play('.query', {opacity:[1,.25,1]}, 970, 150)
    move('.badge', [pose(0,2,0,.92),pose(0,-5,0,1.14),pose(0,1,0,.98),rest], 1100, 820)
    play('.tick', [
      {strokeDasharray:'100 100',strokeDashoffset:0,opacity:1},
      {strokeDasharray:'100 100',strokeDashoffset:0,opacity:0,offset:.21},
      {strokeDasharray:'100 100',strokeDashoffset:100,opacity:0,offset:.22},
      {strokeDasharray:'100 100',strokeDashoffset:0,opacity:1}
    ], 840, 625, 0, glide)
    play('.shield-glow', {transform:['scale(1)','scale(1.35)'],opacity:[0,.7,0]}, 740, 1130)
    play('.rays', marks, 620, 1210)
  }
}

function animateFigure (button) {
  const svg = button.querySelector('.paper-art > svg')
  const draw = gestures[button.dataset.art]
  if (!svg || !draw || !svg.animate || svg.getAnimations({subtree:true}).length) return
  const play = (selector, frames, duration, delay = 0, stagger = 0, easing = soft) => {
    svg.querySelectorAll(selector).forEach((part, i) => {
      const keys = typeof frames === 'function' ? frames(i) : frames
      part.animate(keys, {duration, delay:delay + i * stagger, easing})
    })
  }
  const move = (selector, steps, duration, delay = 0, stagger = 0) => {
    const frames = [rest, ...steps].map(transform => ({transform, easing:soft}))
    play(selector, frames, duration, delay, stagger, 'linear')
  }
  draw(play, move)
}

// Keep the same stagger on each pass. Only visible figures own a timer.
export function loopFigures (root) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const visible = new Set()
  const timers = new Map()
  let covered = false
  const suspended = () => covered || document.hidden || reduced.matches

  function stop (button) {
    clearTimeout(timers.get(button))
    timers.delete(button)
    const svg = button.querySelector('.paper-art svg')
    if (svg && svg.getAnimations) svg.getAnimations({subtree:true}).forEach(a => a.cancel())
  }

  function start (button) {
    if (suspended() || !visible.has(button)) return
    clearTimeout(timers.get(button))
    animateFigure(button)
    timers.set(button, setTimeout(() => start(button), 2950))
  }

  function sync () {
    let delay = 0
    for (const button of visible) {
      if (suspended()) stop(button)
      else if (!timers.has(button)) {
        timers.set(button, setTimeout(() => start(button), delay))
        delay += 820
      }
    }
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio >= .25) visible.add(entry.target)
      else {
        visible.delete(entry.target)
        stop(entry.target)
      }
    }
    sync()
  }, {threshold:.25, rootMargin:'-58px 0px 0px'})
  root.querySelectorAll('.paper-figure').forEach(button => observer.observe(button))
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', sync)
  return {
    start,
    cover (value) {
      covered = value
      sync()
    },
    destroy () {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reduced.removeEventListener('change', sync)
      visible.forEach(stop)
      visible.clear()
    }
  }
}
