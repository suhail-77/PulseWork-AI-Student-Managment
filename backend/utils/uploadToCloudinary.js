import {Readable} from "stream";
import cloudinary from "../config/cloudinary.js";

export const uploadToCloudinary = (buffer) => {
    return new Promise((resolve,reject)=>{
        const uploadStream=cloudinary.uploader.upload_stream({folder:"student_files"},(error,result)=>{
            if(error){
                reject(error)}
            else{
                resolve(result)
            }
        })
        const ReadableStream=Readable.from(buffer);
        ReadableStream.pipe(uploadStream);
    })
}
