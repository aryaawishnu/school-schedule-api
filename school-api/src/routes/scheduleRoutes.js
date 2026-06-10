const router = require("express").Router();

const controller =
require("../controllers/scheduleController");

router.post("/",controller.createSchedule);
router.get("/",controller.getSchedules);
router.put("/:id",controller.updateSchedule);
router.delete("/:id",controller.deleteSchedule);

module.exports = router;

router.post(
 "/upload",
 upload.single("file"),
 controller.uploadExcel
);