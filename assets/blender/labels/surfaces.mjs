// Original, deterministic artwork. Trace routing and footprints are illustrative.
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';

const browser = await chromium.launch({ executablePath: process.env.LAPTOP_CHROMIUM });
try {
  const page = await browser.newPage();
  for (const [name, width, height, color] of [
    ['mainboard', 1470, 1400, '#28567a'], ['sodimm', 840, 360, '#405639'],
    ['disk-pcb', 640, 640, '#225245'],
  ]) {
    const data = await page.evaluate(({ name, width, height, color }) => {
      let seed = width;
      const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      const fill = (x,y,w,h,c) => {
        ctx.fillStyle = c;
        ctx.fillRect(x,y,w,h);
      };
      fill(0,0,width,height,color);
      for (let i=0; i<width*height/15000; i++) {
        ctx.save();
        ctx.translate(random()*width,random()*height);
        ctx.rotate(Math.floor(random()*4)*Math.PI/2);
        const run = random()*175;
        ctx.strokeStyle = random() < .5 ? '#b8ded52b' : '#0716264a';
        for (let j=0; j<9; j++) {
          ctx.translate(0,3);
          ctx.beginPath();
          ctx.moveTo(0,0);
          ctx.lineTo(run,0);
          ctx.lineTo(run+32,32);
          ctx.lineTo(run+82,32);
          ctx.stroke();
          fill(run+81,31,2,2,'#c1bca3');
        }
        ctx.restore();
      }
      for (let i=0; i<width*height/4200; i++) {
        const x = random()*width, y = random()*height;
        ctx.save();
        ctx.translate(x,y);
        ctx.rotate(Math.round(random())*Math.PI/2);
        ctx.strokeStyle = '#dfebdf80';
        ctx.strokeRect(-2,-2,15,26);
        for (let j=0; j<4; j++) {
          fill(0,j*6,11,4,'#afbab9');
          fill(2,j*6,7,4,random()<.5 ? '#252524' : '#9d855a');
        }
        ctx.restore();
      }
      if (name === 'sodimm') {
        for (let i=0;i<130;i++) if (i!==60 && i!==61) fill(8+i*6.34,324,5,36,'#debc70');
        fill(45,109,750,139,'#d9d6c9');
        ctx.fillStyle = '#292b2b';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('Samsung    8 GiB    DDR4',68,155);
        ctx.font = '24px monospace';
        ctx.fillText('M471A1K43EB1-CWE    •    SO-DIMM',68,211);
      }
      return canvas.toDataURL('image/jpeg', .87).split(',')[1];
    }, { name, width, height, color });
    writeFileSync(new URL('../textures/'+name+'.jpg',import.meta.url), Buffer.from(data,'base64'));
  }
} finally {
  await browser.close();
}
