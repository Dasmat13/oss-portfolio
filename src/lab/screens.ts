import { CanvasTexture, SRGBColorSpace } from 'three';
import { stack } from './stack';
import { stations } from './stations';

export function screenTexture(index: number) {
  const station = stations[index];
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  const { color } = station;
  const images = station.logos.map((n) => {
    const image = new Image();
    image.src = stack[n].src;
    return image;
  });
  function paint() {
    ctx.clearRect(0, 0, 1024, 512);
    const fill = ctx.createLinearGradient(0, 0, 1024, 512);
    fill.addColorStop(0, '#091c36');
    fill.addColorStop(1, '#030715');
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, 1024, 512);
    ctx.fillStyle = color + '13';
    for (let i = 0; i < 1024; i += 32) for (let j = 0; j < 512; j += 32) ctx.fillRect(i, j, 2, 2);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1024, 7);
    ctx.fillRect(0, 505, 1024, 7);
    ctx.fillRect(35, 35, 12, 12);
    ctx.font = '600 24px "Chakra Petch", sans-serif';
    ctx.fillText('LAB  /  0' + (index + 1), 65, 51);
    ctx.fillText('ONLINE', 885, 51);
    ctx.fillStyle = color + '60';
    ctx.fillRect(34, 72, 956, 2);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f6fbff';
    let size = index === 0 ? 98 : 88;
    const title = index === 0 ? station.stat : station.name;
    do {
      ctx.font = '700 ' + size-- + 'px "Orbitron Variable",sans-serif';
    } while (ctx.measureText(title).width > 945);
    ctx.fillText(title, 512, 200);
    ctx.fillStyle = color;
    ctx.font = '600 42px "Chakra Petch",sans-serif';
    ctx.fillText(index === 0 ? 'Go  /  Kubernetes  /  Cloud Native' : station.stat, 512, 270);
    images.forEach((img, i) => {
      const x = 390 + i * 122;
      ctx.fillStyle = '#e2f4ff';
      ctx.beginPath();
      ctx.roundRect(x - 45, 308, 90, 90, 18);
      ctx.fill();
      if (img.naturalWidth) ctx.drawImage(img, x - 35, 318, 70, 70);
    });
    ctx.font = '600 29px "Chakra Petch",sans-serif';
    ctx.fillStyle = '#e4f8ff';
    ctx.fillText('OPEN ' + station.name.toUpperCase() + '   >>', 512, 469);
    ctx.textAlign = 'left';
    texture.needsUpdate = true;
  }
  paint();
  Promise.allSettled([
    ...images.map((img) => img.decode()),
    document.fonts.load('700 40px "Orbitron Variable"'),
    document.fonts.load('600 32px "Chakra Petch"')
  ]).then(paint);
  return texture;
}
