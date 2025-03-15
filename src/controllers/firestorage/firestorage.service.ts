import { Injectable } from '@nestjs/common';
import { CreateFirestorageDto } from './dto/create-firestorage.dto';
import { UpdateFirestorageDto } from './dto/update-firestorage.dto';
import * as admin from 'firebase-admin';
import * as config from "config";

@Injectable()
export class FirestorageService {

  private storageBucket: string = config.get("firebase.storageBucket");

  create(createFirestorageDto: CreateFirestorageDto) {
    return 'This action adds a new firestorage';
  }

  findAll() {
    return `This action returns all firestorage`;
  }

  async uploadFile(bucket, file, tm?) {
    let time = ''
    tm? time = tm:null
    var storageRef = await admin.storage().bucket(this.storageBucket).file(`${bucket}/${time+file.originalname}`)
    const blobWriter = storageRef.createWriteStream({
      metadata: {
          contentType: file.mimetype
      }
    })
      blobWriter.on('error', (err) => {
        console.log(err)
    })

    blobWriter.on('finish', () => {
        console.log('success')
    })

    blobWriter.end(file.buffer)
      
        return {url: storageRef.publicUrl(), name: `${bucket}/${time+file.originalname}` };
  }

  async uploadFiles( files: Express.Multer.File[] ) {
    return files;
  }

  update(id: number, updateFirestorageDto: UpdateFirestorageDto) {
    return `This action updates a #${id} firestorage`;
  }

  async remove(bucket) {
    
    await admin.storage().bucket(this.storageBucket).file(bucket).delete();

    return `removed`;
  }
}
