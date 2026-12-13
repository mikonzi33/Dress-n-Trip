import sharp from 'sharp';
await sharp('assets/prototype/module.png')
  .resize({ width: 1000, withoutEnlargement: true })
  .webp({ quality: 91 })
  .toFile('public/images/prototype/module.webp');
await sharp('assets/prototype/valise.png')
  .resize({ width: 1000, withoutEnlargement: true })
  .webp({ quality: 91 })
  .toFile('public/images/prototype/valise.webp');
await sharp('assets/prototype/adjustable-reference.png')
  .resize({ width: 900, withoutEnlargement: true })
  .webp({ quality: 91 })
  .toFile('public/images/prototype/adjustable-reference.webp');
const source = 'assets/generated/atelier-plastic-silver-v5.png';
await sharp(source)
  .resize(1800)
  .webp({ quality: 89 })
  .toFile('public/images/atelier/overview.webp');
await sharp(source)
  .extract({ left: 0, top: 0, width: 1000, height: 1024 })
  .resize(1100)
  .webp({ quality: 89 })
  .toFile('public/images/atelier/open.webp');
await sharp(source)
  .extract({ left: 1015, top: 14, width: 500, height: 505 })
  .resize(800)
  .webp({ quality: 89 })
  .toFile('public/images/atelier/adjustment.webp');
await sharp(source)
  .extract({ left: 1015, top: 534, width: 500, height: 458 })
  .resize(1000)
  .webp({ quality: 90 })
  .toFile('public/images/atelier/mechanism.webp');

for (const finish of ['vegan-kaki', 'vegan-cafe', 'vegan-caramel']) {
  const finishSource = `assets/generated/atelier-${finish}-v5.png`;
  await sharp(finishSource)
    .resize(1800)
    .webp({ quality: 89 })
    .toFile(`public/images/atelier/${finish}-overview.webp`);
  await sharp(finishSource)
    .extract({ left: 0, top: 0, width: 1000, height: 1024 })
    .resize(1100)
    .webp({ quality: 89 })
    .toFile(`public/images/atelier/${finish}.webp`);
}
