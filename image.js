export async function makeImage({name, verse, lines}, credit, illustration) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  const scene = new Image();
  scene.src = './assets/portrait.webp';
  await Promise.all([
    scene.decode(), illustration.decode(),
    document.fonts.load('700 64px Gowun', lines.join('')),
    document.fonts.load('400 34px Gowun', credit)
  ]);

  // Keep the church at the bottom of the lock screen.
  ctx.drawImage(scene, 0, 0, 1080, 1920);
  const shade = ctx.createLinearGradient(0,0,0,1650);
  shade.addColorStop(0, 'rgba(0,15,47,0)');
  shade.addColorStop(.46, 'rgba(0,15,47,.37)');
  shade.addColorStop(.79, 'rgba(0,15,47,.28)');
  shade.addColorStop(1, 'rgba(0,15,47,0)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 1080, 1920);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffdda1';
  ctx.font = '700 46px Gowun';
  ctx.fillText('2027  새해 말씀', 540, 330);
  for (const x of [255, 732]) ctx.fillRect(x, 329, 93, 2);

  let size = 72;
  ctx.font = '700 ' + size + 'px Gowun';
  while (lines.some(line => ctx.measureText(line).width > 931) && size > 38) {
    ctx.font = '700 ' + (--size) + 'px Gowun';
  }
  const gap = Math.min(110, size * 1.75);
  const first = 728 - (lines.length - 1) * gap / 2;
  ctx.fillStyle = '#fff8e5';
  lines.forEach((line, i) => ctx.fillText(line, 540, first + gap * i));
  ctx.font = '700 47px Gowun';
  ctx.fillStyle = '#ffdda1';
  ctx.fillText(name + ' ' + verse, 540, 1456 - first + 117);
  ctx.drawImage(illustration, 335, 1153, 410, 186);
  ctx.fillStyle = '#e3eafa';
  ctx.font = '400 28px Gowun';
  ctx.fillText(credit, 540, 1400);
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(URL.createObjectURL(blob)) : reject(new Error('PNG')), 'image/png');
  });
}
