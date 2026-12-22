let context, output

export function silence() {
  output?.disconnect()
  output = undefined
}

export function play(mark, wins) {
  if (!window.AudioContext) return
  context ??= new AudioContext()
  const ctx = context
  ctx.resume().catch(() => {})
  silence()
  output = ctx.createGain()
  output.connect(ctx.destination)
  const start = ctx.currentTime

  // Two short scrapes for X or a continuous curved stroke for O.
  function scrape(offset, duration) {
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate*duration), ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i=0; i<data.length; i++) {
      const t = i/ctx.sampleRate
      const pressure = Math.sin(Math.PI*t/duration)**0.4
      data[i] = pressure * (0.13+0.05*Math.sin(165*t)) * (Math.random()*2-1)
    }
    const noise = ctx.createBufferSource()
    noise.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.value = 1.7
    filter.frequency.setValueAtTime(1350+offset*900,start+offset)
    filter.frequency.linearRampToValueAtTime(3900,start+offset+duration*.65)
    filter.frequency.linearRampToValueAtTime(1900,start+offset+duration)
    noise.connect(filter).connect(output)
    noise.start(start+offset)
  }
  if (mark==='X') { scrape(0,.3); scrape(.37,.3) }
  else scrape(0,.67)

  if (!wins) return
  // Brass-like attack with a major chord at the end.
  for (const [beat,pitch] of [[0,392],[1,523],[2,659],[3,784],[3,523],[3,659]]) {
    const t = start+.7+beat*.155
    const note = ctx.createOscillator()
    const gain = ctx.createGain()
    note.type='triangle'
    note.frequency.value=pitch
    gain.gain.setValueAtTime(0,t)
    gain.gain.linearRampToValueAtTime(.115,t+.018)
    const end=t+(beat===3?.82:.15)
    gain.gain.exponentialRampToValueAtTime(.0001,end)
    note.connect(gain).connect(output)
    note.start(t)
    note.stop(end)
  }
}
