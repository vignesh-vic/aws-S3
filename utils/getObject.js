const {GetObjectCommand} = require("@aws-sdk/client-s3");
const { s3Client } = require("./s3-credentials");

exports.getObject = async ( key) => {
    try {
        const command = new GetObjectCommand({  
            Bucket:     process.env.AWS_S3_BUCKET,
            Key: key,
        });
        const response = await s3Client.send(command);
        console.log('response: ', response);
        // return response.Body;
    } catch (error) {
        console.error("Error getting object from S3:", error);
        throw error;
    }   
}