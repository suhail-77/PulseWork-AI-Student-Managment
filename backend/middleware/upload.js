    import path from 'path';
    import multer from 'multer';    
    
    const storage=multer.memoryStorage();

    const fileFilter=(req,file,cb)=>{
        const allowedFileTypes=['.jpeg','.jpg','.png','.gif'];
        if(allowedFileTypes.includes(path.extname(file.originalname).toLowerCase())){
            cb(null,true);
        }else{
            cb(new Error("Invalid File Type"),false);
        }
    }

    const upload=multer({
        storage:storage,
        fileFilter:fileFilter,
        limits:{fileSize:1024*1024*5} //5MB
    })

    export default upload;