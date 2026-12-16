// Daylight beyond the high windows of the Magic Lab.
export function paintSky(canvas) {
  const { width, height } = canvas;
  const ctx = canvas.getContext('2d');
  const light = ctx.createLinearGradient(0,0,0,height);
  light.addColorStop(0,'#8ccbff');
  light.addColorStop(.45,'#fff4ca');
  light.addColorStop(.56,'#b6ce75');
  light.addColorStop(1,'#548d79');
  ctx.fillStyle=light;
  ctx.fillRect(0,0,width,height);
}
