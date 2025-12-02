const StudentModel = require("../models/students");

exports.getStudents = async (req, res) => {
    const allStudents = await StudentModel.findAndCountAll();
    res.json({result: allStudents});
}

exports.addStudent = async (req, res) => {
    const newStudent = await StudentModel.create(req.body);
    res.status(201).json({
        result: newStudent
    })
}

exports.getStudentByID = async (req, res) => {
    const student = await StudentModel.findByPk(req.params.id);
    if (student) res.json({result: student})
    else res.status(404).send({message: "Student not found..."});
}

exports.updateStudentById = async (req, res) => {
    const isUpdated = await StudentModel.update(req.body, {
        where: {
            id: req.params.id
        }
    });
    
    const updatedStudent = await StudentModel.findByPk(req.params.id);
    res.status(202).json({
        isUpdated: Boolean(isUpdated[0]),
        result: updatedStudent
    });

}

exports.deleteStudentById = async (req,res) => {
    const isDeleted = await StudentModel.destroy({
        where: {
            id: req.params.id
        }
    });

    if (!isDeleted) res.status(404).send({message: "Student not found..."})
    res.status(204).send("Deleted.")
}