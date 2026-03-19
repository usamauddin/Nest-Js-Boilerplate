import { Injectable } from '@nestjs/common';
import * as AWS from 'aws-sdk';

@Injectable()
export class FileUploadService {
  private s3: AWS.S3;
  constructor() {
    this.s3 = new AWS.S3({
      s3ForcePathStyle: false,
      // endpoint: process.env.BUCKET_ORIGIN,
      accessKeyId: process.env.BUCKET_ACCESS_KEY,
      secretAccessKey: process.env.BUCKET_SECRET_KEY,
      region: process.env.BUCKET_REGION,
    });
  }

  async uploadFile(key, buffer, extension) {
    try {
      console.log(key, buffer, extension);
      const data = await this.s3
        .upload({
          Bucket: process.env.BUCKET_NAME,
          Key: key,
          Body: buffer,
          ACL: 'public-read',
          ContentType: extension,
        })
        .promise();
      return data.Location;
    } catch (error) {
      throw error;
    }
  }

  async deleteFile(key) {
    try {
      const params = {
        Bucket: process.env.BUCKET_NAME,
        Key: key,
      };

      const result = await this.s3.deleteObject(params).promise();
      return result;
    } catch (error) {
      console.log(error);
    }
  }
}