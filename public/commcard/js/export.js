/* CommCard: saves a phrase as a 1080 x 1080 picture, made on the device. */
const Picture = (() => {
  const LINK = 'https://www.estushealth.com.au/commcard/'
  const SIZE = 1080
  const PAD = 90
  const FOOT = 170
  const BARS = ['#344982', '#2F6F9E', '#2CA5B8', '#AB5C95']

  const wrap = (ctx, text, max) => {
    const lines = []
    let line = ''
    for (const word of text.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word
      if (line && ctx.measureText(next).width > max) { lines.push(line); line = word } else line = next
    }
    return [...lines, line]
  }

  const qr = () => {
    const box = document.createElement('div')
    try {
      new QRCode(box, { text: LINK, width: 220, height: 220, colorDark: '#1D2550', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M })
      return box.querySelector('canvas')
    } catch { return null }
  }

  const draw = async (text, look) => {
    await document.fonts?.load('700 80px Gabarito').catch(() => {})
    const c = document.createElement('canvas')
    c.width = c.height = SIZE
    const x = c.getContext('2d')
    x.fillStyle = look.tint
    x.fillRect(0, 0, SIZE, SIZE)
    BARS.forEach((b, i) => { x.fillStyle = b; x.fillRect((SIZE / 4) * i, 0, SIZE / 4 + 1, 22) })

    const room = SIZE - FOOT - 22 - PAD * 1.4
    let size = 128
    let lines
    do {
      size -= 4
      x.font = `700 ${size}px Gabarito, sans-serif`
      lines = wrap(x, text, SIZE - PAD * 2)
    } while (size > 40 && (lines.length * size * 1.16 > room || lines.some((l) => x.measureText(l).width > SIZE - PAD * 2)))
    x.fillStyle = look.ink
    x.textBaseline = 'middle'
    const lh = size * 1.16
    const top = 22 + (SIZE - FOOT - 22 - lines.length * lh) / 2 + lh / 2
    lines.forEach((l, i) => x.fillText(l, PAD, top + i * lh))

    x.fillStyle = '#FFFFFF'
    x.fillRect(0, SIZE - FOOT, SIZE, FOOT)
    x.fillStyle = '#1D2550'
    x.font = '700 42px Gabarito, sans-serif'
    x.fillText('CommCard by Estus Health', PAD, SIZE - FOOT + 66)
    x.font = '500 30px "Atkinson Hyperlegible Next", sans-serif'
    x.fillStyle = '#475073'
    x.fillText('www.estushealth.com.au/commcard', PAD, SIZE - FOOT + 112)
    const code = qr()
    if (code) x.drawImage(code, SIZE - PAD - 128, SIZE - FOOT + 21, 128, 128)
    return c
  }

  const save = async (text, look) => {
    const c = await draw(text, look)
    const a = document.createElement('a')
    a.download = `commcard-${text.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 36).replace(/^-|-$/g, '')}.png`
    a.href = c.toDataURL('image/png')
    document.body.append(a)
    a.click()
    a.remove()
  }

  return { draw, save }
})()
