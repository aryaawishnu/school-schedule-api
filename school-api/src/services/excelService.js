exports.exportExcel =
async(req,res)=>{

 const data =
 await prisma.schedule.findMany();

 const workbook =
 XLSX.utils.book_new();

 const worksheet =
 XLSX.utils.json_to_sheet(data);

 XLSX.utils.book_append_sheet(
  workbook,
  worksheet,
  "Schedules"
 );

 XLSX.writeFile(
  workbook,
  "report.xlsx"
 );

 res.download(
  "report.xlsx"
 );

}