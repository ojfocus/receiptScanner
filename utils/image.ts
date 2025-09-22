/**
 * Compresses an image represented by a data URL.
 * Resizes the image to a maximum width while maintaining aspect ratio
 * and converts it to a JPEG format with a specified quality.
 *
 * @param dataUrl The base64 data URL of the source image.
 * @param quality The quality of the output JPEG, from 0.0 to 1.0 (default is 0.7).
 * @param maxWidth The maximum width of the output image in pixels (default is 1024).
 * @returns A promise that resolves with the compressed image data URL as a string.
 */
export const compressImage = (
  dataUrl: string,
  quality: number = 0.7,
  maxWidth: number = 1024
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = dataUrl;

    img.onload = () => {
      if (img.width <= maxWidth) {
        // If image is already smaller than max width, no need to resize,
        // but we still convert to JPEG for consistent format and compression.
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          return reject(new Error('Could not get canvas context'));
        }
        ctx.drawImage(img, 0, 0);
        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        return resolve(compressedDataUrl);
      }

      // Resize the image
      const canvas = document.createElement('canvas');
      const scaleFactor = maxWidth / img.width;
      const newWidth = maxWidth;
      const newHeight = img.height * scaleFactor;

      canvas.width = newWidth;
      canvas.height = newHeight;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return reject(new Error('Could not get canvas context'));
      }

      ctx.drawImage(img, 0, 0, newWidth, newHeight);

      const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
      resolve(compressedDataUrl);
    };

    img.onerror = (error) => {
      console.error("Image loading failed:", error);
      reject(new Error("Failed to load image for compression."));
    };
  });
};