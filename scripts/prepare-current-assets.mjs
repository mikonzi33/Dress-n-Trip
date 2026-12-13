import sharp from 'sharp';
await sharp('assets/prototype/module.png')
  .resize({ width: 1000, withoutEnlargement: true })
  .webp({ quality: 91 })
  .toFile('public/images/prototype/module.webp');
await sharp('assets/prototype/valise.png')
  .resize({ width: 1000, withoutEnlargement: true })
  .webp({ quality: 91 })
  .toFile('public/images/prototype/valise.webp');
const source = 'assets/generated/atelier-premium.png';
await sharp(source)
  .resize(1800)
  .webp({ quality: 89 })
  .toFile('public/images/atelier/overview.webp');
await sharp(source)
  .extract({ left: 0, top: 0, width: 1030, height: 1024 })
  .resize(1100)
  .webp({ quality: 89 })
  .toFile('public/images/atelier/open.webp');
await sharp(source)
  .extract({ left: 1080, top: 0, width: 456, height: 570 })
  .resize(800)
  .webp({ quality: 89 })
  .toFile('public/images/atelier/closed.webp');
await sharp(source)
  .extract({ left: 1035, top: 590, width: 501, height: 430 })
  .resize(1000)
  .webp({ quality: 90 })
  .toFile('public/images/atelier/detail.webp');
