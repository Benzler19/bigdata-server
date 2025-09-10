const { authJwt } = require("../../middlewares")

const { NrruController } = require('../../controllers')

module.exports = function (app) {
    app.post('/student/getStudentNrruBy', authJwt.verifyToken,NrruController.getStudentNrruBy)
    app.post('/staff/getStaffNrruBy', authJwt.verifyToken,NrruController.getStaffNrruBy)
    app.post('/user/getUserNrruBy', authJwt.verifyToken,NrruController.getUserNrruBy)
}