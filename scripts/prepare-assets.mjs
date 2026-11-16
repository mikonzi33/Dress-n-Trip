import sharp from 'sharp';
for (const color of ['vert-olive', 'beige', 'anthracite', 'bleu-marine', 'terracotta']) {
  await sharp(`assets/generated/${color}.png`)
    .resize(1000)
    .webp({ quality: 86 })
    .toFile(`public/images/catalog/${color}.webp`);
}
await sharp('assets/generated/hero.png')
  .resize(1920)
  .webp({ quality: 88 })
  .toFile('public/images/concept/hero.webp');
await sharp('references/original-concept-hanging.png')
  .extract({ left: 1170, top: 284, width: 638, height: 638 })
  .resize(1000)
  .webp({ quality: 85 })
  .toFile('public/images/concept/hanging.webp');
await sharp('references/original-concept-suitcase.png')
  .extract({ left: 985, top: 0, width: 935, height: 990 })
  .resize(1000)
  .webp({ quality: 85 })
  .toFile('public/images/concept/packed.webp');
await sharp('assets/generated/material.png')
  .resize(1200)
  .webp({ quality: 88 })
  .toFile('public/images/concept/material.webp');
await sharp('assets/brand/dress-n-trip-logo.png')
  .extract({ left: 410, top: 140, width: 440, height: 660 })
  .resize(64, 96)
  .png()
  .toFile('public/icon.png');
