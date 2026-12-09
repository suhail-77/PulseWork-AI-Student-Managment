import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    department: {
      type: String,
      required: true,
      trim: true,
    },
  age:{
      type:Number,
      min:18,
      max:50,
      required:true,
  },
  password:{
    type:String,
    required:true,
  },
  role:{
    type:String,
    enum:["student","admin"],
    default:"student"
  },
  imageurl:{
    type:String,
    default:""
  },
  impagePublicId:{
    type:String,
    default:""
  }  
});
const student = mongoose.model("Student", studentSchema);

export default student;
