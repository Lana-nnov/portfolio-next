import sharp from "sharp";
import { readdirSync, mkdirSync } from "fs";

const input = "./screenshots";
const output = "./public/projects";
const WIDTH = 1200;
const MAX_HEIGHT = 2400;

mkdirSync(output, { recursive: true });

for (const file of readdirSync(input)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const name = file.replace(/\.\w+$/, ".webp");

  // 1. Уменьшаем до нужной ширины
  const resized = await sharp(`${input}/${file}`)
    .resize({ width: WIDTH })
    .toBuffer({ resolveWithObject: true });

  const { width, height } = resized.info;

  // 2. Оставляем верхнюю часть страницы и сохраняем в WebP
  await sharp(resized.data)
    .extract({ left: 0, top: 0, width, height: Math.min(height, MAX_HEIGHT) })
    .webp({ quality: 80 })
    .toFile(`${output}/${name}`);

  console.log("Готово:", name);
}