import { Injectable } from "@nestjs/common";
import { CreateFirestorageDto } from "./dto/create-firestorage.dto";
import { UpdateFirestorageDto } from "./dto/update-firestorage.dto";
import * as admin from "firebase-admin";
import * as config from "config";

@Injectable()
export class FirestorageService {
  private bucketUrl: string = config.get("firebase.storageBucket");

  constructor() {}

  create(createFirestorageDto: CreateFirestorageDto) {
    return "This action adds a new firestorage";
  }

  findAll() {
    return `This action returns all firestorage`;
  }

  async uploadFile(bucket, file, tm?) {
    let time = "";
    tm ? (time = tm) : null;
    
    const storageRef = admin
      .storage()
      .bucket(this.bucketUrl)
      .file(`${bucket}/${time + file.originalname}`);

    await new Promise<void>((resolve, reject) => {
      const blobWriter = storageRef.createWriteStream({
        metadata: {
          contentType: file.mimetype,
        },
      });

      blobWriter.on("error", (err) => {
        console.log(err);
        reject(err);
      });

      blobWriter.on("finish", () => {
        console.log("success");
        resolve();
      });

      blobWriter.end(file.buffer);
    });

    return {
      url: storageRef.publicUrl(),
      name: `${bucket}/${time + file.originalname}`,
    };
  }

  async uploadFiles(bucket, files: Express.Multer.File[], tm?) {
    const uploadedFilesPromises = files.map(
      async (file) => await this.uploadFile(bucket, file, tm),
    );
    const uploadedFiles = await Promise.all(uploadedFilesPromises);

    return uploadedFiles;
  }

  update(id: number, updateFirestorageDto: UpdateFirestorageDto) {
    return `This action updates a #${id} firestorage`;
  }

  async remove(bucket) {
    await admin.storage().bucket(this.bucketUrl).file(bucket).delete();

    return `removed`;
  }

  static async getFileUrl(name: string): Promise<string> {
    try {
      const fileRef = admin
        .storage()
        .bucket(config.get("firebase.storageBucket"))
        .file(name);
      const [url] = await fileRef.getSignedUrl({
        action: "read",
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 días
      });

      return url;
    } catch (error) {
      console.error("Error obteniendo la URL del archivo:", error);
      return null;
    }
  }
}
