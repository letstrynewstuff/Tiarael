// import multer from "multer";
// import { AppError } from "../utils/AppError.js";

// const upload = multer({
//   storage: multer.memoryStorage(),
//   limits: { fileSize: 10 * 1024 * 1024, files: 4 },
//   fileFilter: (req, file, cb) =>
//     file.mimetype.startsWith("image/")
//       ? cb(null, true)
//       : cb(new AppError(400, "Only image files are allowed.")),
// }).array("images", 4);

// export function uploadImages(req, res, next) {
//   upload(req, res, (err) => {
//     if (!err) return next();
//     if (err instanceof multer.MulterError) {
//       return next(
//         new AppError(
//           400,
//           err.code === "LIMIT_FILE_SIZE"
//             ? "Each photo must be under 10 MB."
//             : "Too many photos (max 4).",
//         ),
//       );
//     }
//     next(err);
//   });
// }



import multer from "multer";
import { AppError } from "../utils/AppError.js";

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 4,
  },
  fileFilter: (req, file, cb) =>
    file.mimetype.startsWith("image/")
      ? cb(null, true)
      : cb(new AppError(400, "Only image files are allowed.")),
});

const uploadMultiple = upload.array("images", 4);
const uploadSingle = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (req, file, cb) =>
    file.mimetype.startsWith("image/")
      ? cb(null, true)
      : cb(new AppError(400, "Only image files are allowed.")),
}).single("image");

export function uploadImages(req, res, next) {
  uploadMultiple(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      return next(
        new AppError(
          400,
          err.code === "LIMIT_FILE_SIZE"
            ? "Each photo must be under 10 MB."
            : "Too many photos (max 4).",
        ),
      );
    }

    next(err);
  });
}

export function uploadCover(req, res, next) {
  uploadSingle(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      return next(
        new AppError(
          400,
          err.code === "LIMIT_FILE_SIZE"
            ? "The photo must be under 10 MB."
            : "Upload one photo only.",
        ),
      );
    }

    next(err);
  });
}
