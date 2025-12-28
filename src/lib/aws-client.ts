import { S3Client } from "@aws-sdk/client-s3";
import { EC2Client } from "@aws-sdk/client-ec2";
import { LambdaClient } from "@aws-sdk/client-lambda";
import { IAMClient } from "@aws-sdk/client-iam";

const region = process.env.AWS_REGION || "us-east-1";

const config = {
  region,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
};

export const s3Client = new S3Client(config);
export const ec2Client = new EC2Client(config);
export const lambdaClient = new LambdaClient(config);
export const iamClient = new IAMClient(config);
