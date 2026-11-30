import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PALETTES = {
    a: [
        [0x05, 0x05, 0x05],
        [0xff, 0x5c, 0x45],
        [0xdf, 0xff, 0x00],
    ],
    b: [
        [0x05, 0x05, 0x05],
        [0xdf, 0xff, 0x00],
        [0xf4, 0xf3, 0xef],
    ],
} as const;

function collect(dir: string): string[] {
    if (!fs.existsSync(dir)) return [];
    const files: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) files.push(...collect(full));
        else if (/\.(png|jpe?g)$/i.test(entry.name) && !/-duo-[ab]\./i.test(entry.name)) files.push(full);
    }
    return files;
}

async function writeVariant(input: string, variant: 'a' | 'b'): Promise<void> {
    const { data, info } = await sharp(input).grayscale().raw().toBuffer({ resolveWithObject: true });
    const palette = PALETTES[variant];
    const rgb = Buffer.alloc(info.width * info.height * 3);
    for (let index = 0; index < data.length; index += 1) {
        const level = data[index] < 85 ? 0 : data[index] < 170 ? 1 : 2;
        const [r, g, b] = palette[level];
        const offset = index * 3;
        rgb[offset] = r;
        rgb[offset + 1] = g;
        rgb[offset + 2] = b;
    }
    const dest = input.replace(/\.(png|jpe?g)$/i, `-duo-${variant}.webp`);
    await sharp(rgb, { raw: { width: info.width, height: info.height, channels: 3 } })
        .webp({ quality: 76 })
        .toFile(dest);
}

async function main(): Promise<void> {
    const root = path.join(process.cwd(), 'public');
    const files = [
        ...collect(path.join(root, 'projects')),
        path.join(root, 'chethana.jpg'),
    ].filter((file) => fs.existsSync(file));

    for (const file of files) {
        await writeVariant(file, 'a');
        await writeVariant(file, 'b');
        process.stdout.write(`duotone ${path.relative(root, file)}\n`);
    }
}

main().catch((error: unknown) => {
    const message = error instanceof Error ? error.message : 'duotone failed';
    process.stderr.write(`${message}\n`);
    process.exitCode = 1;
});
