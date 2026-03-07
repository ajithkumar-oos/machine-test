import mongoose from "mongoose";

const biodataSchema = new mongoose.Schema({
userId:{type:mongoose.Schema.Types.ObjectId, ref:"User", required:true},
fullName:{type:String, required:true},
email:{type:String, required:true},
phone:{type:String, required:true},
dob:{type:Date, required:true},
 gender: {type: String,enum: ["Male", "Female", "Other"],required: true},
address:{type:String, required:true},

profileImage:{type:String}
},
{timestamps:true}
)

export default mongoose.model("Biodata", biodataSchema);
