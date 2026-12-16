import cloudinary from "./cloudinary.js";

/**
 * Upload an in-memory Multer file or local file path to Cloudinary.
 */
export const uploadToCloudinary = async (fileOrPath, folder) => {
  try {
    if (typeof fileOrPath === "string") {
      const result = await cloudinary.uploader.upload(fileOrPath, { folder });
      return result.secure_url;
    }

    if (fileOrPath?.buffer) {
      return await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder },
          (error, result) => {
            if (error) return reject(error);
            resolve(result.secure_url);
          }
        );
        stream.end(fileOrPath.buffer);
      });
    }

    if (fileOrPath?.path) {
      const result = await cloudinary.uploader.upload(fileOrPath.path, { folder });
      return result.secure_url;
    }

    throw new Error("No file data provided for upload");
  } catch (error) {
    console.error("Error uploading to Cloudinary:", error);
    throw error;
  }
};
