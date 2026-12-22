// Renders a shareable quiz result card in the Estus look: white card, navy
// ground, the four-colour bar, Gabarito headline, Atkinson body. We wait for
// the fonts so the canvas does not draw in a system fallback.

const INK = '#1D2550';
const SOFT = '#475073';
const STRIPE = ['#344982', '#2F6F9E', '#2CA5B8', '#AB5C95'];
const HEAD = '"Gabarito Variable"';
const BODY = '"Atkinson Hyperlegible Next Variable"';

async function ensureFonts() {
  if (!document.fonts || !document.fonts.load) return;
  try {
    await Promise.all([document.fonts.load(`700 52px ${HEAD}`), document.fonts.load(`500 26px ${BODY}`)]);
  } catch (e) {
    /* fall through to whatever is available */
  }
}

// Shrink a font until the text fits within maxWidth.
function fitFont(ctx, text, weight, family, startPx, maxWidth) {
  let size = startPx;
  ctx.font = `${weight} ${size}px ${family}`;
  while (ctx.measureText(text).width > maxWidth && size > 24) {
    size -= 2;
    ctx.font = `${weight} ${size}px ${family}`;
  }
  return size;
}

export async function generateShareImage({
  quizName,
  archetypeName,
  archetypeEmoji,
  archetypeSubtitle,
  quizSlug,
  archetypeSlug,
}) {
  await ensureFonts();

  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');

  // Colour bar, then a white card on sky.
  ctx.fillStyle = '#DCE8F1';
  ctx.fillRect(0, 0, 1200, 630);
  STRIPE.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(i * 300, 0, 300, 18); });
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(56, 66, 1088, 440, 32); else ctx.rect(56, 66, 1088, 440);
  ctx.fill();

  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'center';
  ctx.fillStyle = INK;
  ctx.font = '110px serif';
  ctx.fillText(archetypeEmoji, 600, 214);

  ctx.font = `600 26px ${BODY}`;
  ctx.fillStyle = '#176875';
  ctx.fillText(quizName, 600, 282);

  const nameText = `You're ${/^the /i.test(archetypeName) ? archetypeName.replace(/^The /, 'the ') : `a ${archetypeName}`}`;
  const nameSize = fitFont(ctx, nameText, 700, HEAD, 72, 1000);
  ctx.font = `700 ${nameSize}px ${HEAD}`;
  ctx.fillStyle = INK;
  ctx.fillText(nameText, 600, 370);

  fitFont(ctx, archetypeSubtitle, 500, BODY, 30, 1000);
  ctx.fillStyle = SOFT;
  ctx.fillText(archetypeSubtitle, 600, 430);

  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.font = `700 30px ${HEAD}`;
  ctx.fillText('Estus Health', 60, 572);
  ctx.textAlign = 'right';
  ctx.font = `600 24px ${BODY}`;
  ctx.fillText('estushealth.com.au', 1140, 572);

  // Trigger download.
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${quizSlug}-${archetypeSlug}-result.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
}
