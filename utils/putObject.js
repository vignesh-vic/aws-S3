const { PutObjectCommand } = require("@aws-sdk/client-s3");
const  { s3Client } =require("./s3-credentials.js");


exports.putObject = async (file, filename) => {
  try {
    const params = {
      Bucket: process.env.AWS_S3_BUCKET,
      Key: `${filename}`,
      Body: file,
      ContentType: "image/jpeg,png,jpg",
    };
    const command = new PutObjectCommand(params);
    const data =   await s3Client.send(command);

    if (data.$metadata.httpStatusCode === 200) {
      let fileUrl = `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${params.Key}`;
    
      return { fileUrl, key: params.Key };
    } else {
      console.error("File upload failed");
      throw new Error("File upload failed");
    }

} catch (err) {
    console.error("Error uploading file to S3:", err);
    throw err;
  }
};
