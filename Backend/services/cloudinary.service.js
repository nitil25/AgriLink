
import cloudinary from "../config/cloudinary.js";

const uploadImage = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "agrilink/crops",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    );

    stream.end(fileBuffer);
  });
};


export const uploadImages = async (files = []) => {
  const uploadedImages = [];

  try {
    for (const file of files) {
      const image = await uploadImage(file.buffer);
      uploadedImages.push(image);
    }

    return uploadedImages;

  } catch (error) {
    await deleteImages(uploadedImages);
    throw error;
  }
};


export const deleteImages = async (images = []) => {
  await Promise.allSettled(
    images
      .filter((image) => image.publicId)
      .map((image) =>
        cloudinary.uploader.destroy(image.publicId)
      )
  );
};
