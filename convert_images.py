import os
from PIL import Image

def convert_images_to_webp(root_dir):
    for dirpath, dirnames, filenames in os.walk(root_dir):
        for filename in filenames:
            if filename.lower().endswith(('.png', '.jpg', '.jpeg')):
                file_path = os.path.join(dirpath, filename)
                webp_path = os.path.splitext(file_path)[0] + '.webp'
                
                try:
                    with Image.open(file_path) as img:
                        img.save(webp_path, 'WEBP')
                        print(f"Converted: {file_path} -> {webp_path}")
                except Exception as e:
                    print(f"Failed to convert {file_path}: {e}")

if __name__ == "__main__":
    images_dir = os.path.join(os.getcwd(), 'images')
    if os.path.exists(images_dir):
        convert_images_to_webp(images_dir)
    else:
        print(f"Directory not found: {images_dir}")
