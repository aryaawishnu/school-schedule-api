const prisma = require("../config/prisma");

exports.createSchedule = async(req,res)=>{

 try{

   const schedule =
   await prisma.schedule.create({
     data:req.body
   });

   res.status(201).json(schedule);

 }catch(err){

   res.status(500).json(err);

 }

}
exports.getSchedules = async(req,res)=>{

 const schedules =
 await prisma.schedule.findMany();

 res.json(schedules);

}
exports.updateSchedule = async(req,res)=>{

 const id = req.params.id;

 const schedule =
 await prisma.schedule.update({

   where:{id},

   data:req.body

 });

 res.json(schedule);

}
exports.deleteSchedule = async(req,res)=>{

 await prisma.schedule.delete({
   where:{
     id:req.params.id
   }
 });

 res.json({
   message:"Deleted"
 });

 exports.studentSchedule =
async(req,res)=>{

 const {class_code,date} =
 req.query;

 const schedules =
 await prisma.schedule.findMany({

   where:{
     class_code,
     date:new Date(date)
   },

   orderBy:{
     jam_ke:"asc"
   }

 });

 res.json(schedules);

}
}
exports.teacherSchedule =
async(req,res)=>{

 const {
  teacher_nik,
  start_date,
  end_date
 } = req.query;

 const schedules =
 await prisma.schedule.findMany({

   where:{

     teacher_nik,

     date:{
       gte:new Date(start_date),
       lte:new Date(end_date)
     }

   }

 });

 const totalJP =
 schedules.length;

 res.json({

   teacher_nik,

   totalJP,

   schedules

 });

}

const XLSX =
require("xlsx");

exports.uploadExcel =
async(req,res)=>{

 const workbook =
 XLSX.readFile(req.file.path);

 const sheet =
 workbook.Sheets[
 workbook.SheetNames[0]
 ];

 const data =
 XLSX.utils.sheet_to_json(sheet);

 for(const row of data){

   await prisma.schedule.create({
     data:row
   });

 }

 res.json({
   message:"Import Success"
 });

}