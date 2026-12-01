import cloudinary from "../config/cloudinary.js";

export function uploadBuffer(buffer, folder = "tiarael/outfits") {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder,
          resource_type: "image",
          transformation: [{ width: 1600, height: 2000, crop: "limit" }],
        },
        (err, result) =>
          err
            ? reject(err)
            : resolve({ url: result.secure_url, publicId: result.public_id }),
      )
      .end(buffer);
  });
}

export const deleteImages = (publicIds) =>
  Promise.allSettled(publicIds.map((id) => cloudinary.uploader.destroy(id)));
