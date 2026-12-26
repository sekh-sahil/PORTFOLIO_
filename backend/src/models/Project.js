import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:80},type:{type:String,default:'Admin-added project'},description:{type:String,default:'Project added by the portfolio administrator.'},technologies:{type:[String],default:[]},image:{type:String,default:'/images/projects/ideanest.svg'},liveUrl:{type:String,required:true},githubUrl:{type:String,required:true}},{timestamps:true});
export default mongoose.model('Project',schema);
