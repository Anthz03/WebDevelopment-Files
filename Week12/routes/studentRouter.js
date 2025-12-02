const router = require("express").Router();
const studentController = require("../controllers/studentController");

router.route("/students")
    .get(studentController.getStudents)
    .post(studentController.addStudent);

router.route("/students/:id")
    .get(studentController.getStudentByID)
    .put(studentController.updateStudentById)
    .delete(studentController.deleteStudentById)


module.exports = router;
