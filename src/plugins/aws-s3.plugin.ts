import { FastifyInstance, FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { S3Client } from "@aws-sdk/client-s3";
import { MultipartFile } from "@fastify/multipart";
import { Upload } from "@aws-sdk/lib-storage";

export interface IAwsS3Client {
  upload_to_bucket: (
    file: MultipartFile | undefined,
  ) => Promise<string | undefined>;
}
const awsS3Plugin: FastifyPluginAsync = fp(
  async (fastify: FastifyInstance) => {
    const s3Client = new S3Client();
    const awsS3Helpers: IAwsS3Client = {
      upload_to_bucket: async (file) => {
        if (!file || !(await file?.toBuffer())?.length) {
          throw new Error("File or file buffer is missing.");
        }

        const uploadParams = {
          Bucket: "user-profile-dating",
          Key: `${"user-profile"}/${file.filename}`,
          Body: await file.toBuffer(),
          ContentType: file.mimetype,
        };

        // Upload file to S3 using AWS SDK v3
        const upload = new Upload({
          client: s3Client,
          params: uploadParams,
        });
        const data = await upload.done();

        return data.Location;

        // Respond with the URL of the uploaded file
      },
    };

    fastify.decorate("awsS3Client", {
      getter: () => awsS3Helpers,
    });
  },
  {
    fastify: "5.x",
    name: "plugin-aws-s3",
    dependencies: ["@fastify/env"],
  },
);

export default awsS3Plugin;

// //Code for upload image
// const storage = multer.memoryStorage();
// const fileFilter = (req, file, cb) => {
//   const fileTypes = /jpeg|jpg|png|gif/;
//   const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
//   const mimetype = fileTypes.test(file.mimetype);
//
//   if (mimetype && extname) {
//     return cb(null, true);
//   } else {
//     throw new ApiError(httpStatus.StatusCodes.OK, "Only images are allowed ");
//   }
// };
//
// const upload = multer({
//   storage: storage,
//   fileFilter: fileFilter,
// });
// //END
// const deleteFromS3 = (key) => {
//   const params = {
//     Bucket: "user-profile-dating",
//     Key: key,
//   };
//
//   return new Promise((resolve, reject) => {
//     s3.deleteObject(params, (err, data) => {
//       if (err) {
//         console.error("Error deleting file from S3:", err);
//         reject(err);
//       } else {
//         console.log("Successfully deleted file from S3:", params);
//         // console.log(data);
//         resolve(data);
//       }
//     });
//   });
// };
// module.exports = { uploadToS3, upload, deleteFromS3 };
