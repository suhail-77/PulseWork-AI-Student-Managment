import multer from "multer";
const storage=multer.memoryStorage();
const upload=multer({
    storage,
    limits:{
        fileSize: 5*1024*1024
    },
    fileFilter:(req,file,cb)=>{
        if(file.mimetype === "application/pdf" || file.originalname.toLowerCase().endsWith(".pdf")){
            cb(null,true);
        }
        else{
            cb(new Error("Only PDF files allowed"));
        }
    }
});

export default upload;
