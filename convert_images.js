const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const rootDir = __dirname;
const imagesDir = path.join(rootDir, 'images');

function getFiles(dir, files = []) {
    const fileList = fs.readdirSync(dir);
    for (const file of fileList) {
        const name = `${dir}/${file}`;
        if (fs.statSync(name).isDirectory()) {
            getFiles(name, files);
        } else {
            files.push(name);
        }
    }
    return files;
}

async function convertImages() {
    if (!fs.existsSync(imagesDir)) {
        console.error('Images directory not found');
        return;
    }

    const files = getFiles(imagesDir);
    let count = 0;

    for (const file of files) {
        if (file.match(/\.(jpg|jpeg|png)$/i)) {
            const output = file.replace(/\.(jpg|jpeg|png)$/i, '.webp');

            try {
                await sharp(file)
                    .webp({ quality: 80 })
                    .toFile(output);
                console.log(`Converted: ${path.basename(file)} -> ${path.basename(output)}`);
                count++;
            } catch (err) {
                console.error(`Error converting ${file}:`, err);
            }
        }
    }
    console.log(`\nConversion complete. Converted ${count} images.`);
}

convertImages();
