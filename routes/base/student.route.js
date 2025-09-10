const { authJwt } = require("../../middlewares")

const { StudentController } = require('../../controllers')

module.exports = function (app) {

    app.post('/student/getStudentBy', authJwt.verifyToken,StudentController.getStudentBy)
     app.post('/student/getNumberStudentBy', authJwt.verifyToken,StudentController.getNumberStudentBy)
    app.post('/student/getStudentById', authJwt.verifyToken, StudentController.getStudentById)
    app.post('/student/getStudentByClasroomId', authJwt.verifyToken, StudentController.getStudentByClasroomId)
    app.post('/student/updateStudentEnd', authJwt.verifyToken, StudentController.updateStudentEnd)
    app.post('/student/updateStudentById', authJwt.verifyToken, StudentController.updateStudentById)
    app.post('/student/insertStudent', authJwt.verifyToken, StudentController.insertStudent)
    app.post('/student/insertStudentLEC', authJwt.verifyToken, StudentController.insertStudentLEC)
    app.post('/student/deleteStudentById', authJwt.verifyToken, StudentController.deleteStudentById)
    app.post('/student/insertStudentAddress', authJwt.verifyToken, StudentController.insertStudentAddress)
    app.post('/student/updateStudentAddressById', authJwt.verifyToken, StudentController.updateStudentAddressById)
}