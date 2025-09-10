const { authJwt } = require("../../middlewares")
const { StudentInAwardController } = require('../../controllers')

module.exports = function (app) {

    app.post('/student-in-award/getStudentInAwardBy', authJwt.verifyToken, StudentInAwardController.getStudentInAwardBy);
    app.post('/student-in-award/getStudentInAwardById', authJwt.verifyToken, StudentInAwardController.getStudentInAwardById);
    app.post('/student-in-award/updateStudentInAwardById', authJwt.verifyToken, StudentInAwardController.updateStudentInAwardById);
    app.post('/student-in-award/insertStudentInAward', authJwt.verifyToken, StudentInAwardController.insertStudentInAward);
    app.post('/student-in-award/deleteStudentInAwardById', authJwt.verifyToken, StudentInAwardController.deleteStudentInAwardById);
};