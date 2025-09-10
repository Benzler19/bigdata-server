const { authJwt } = require("../../middlewares");
const { StaffController } = require('../../controllers');

module.exports = function (app) {
    app.post('/staff/getStaffBy', authJwt.verifyToken, StaffController.getStaffBy);
    app.post('/staff/getNumberStaffBy', authJwt.verifyToken, StaffController.getNumberStaffBy);
    app.post('/staff/getStaffById', authJwt.verifyToken, StaffController.getStaffById);
    app.post('/staff/updateStaffById', authJwt.verifyToken, StaffController.updateStaffById);
    app.post('/staff/insertStaff', authJwt.verifyToken, StaffController.insertStaff);
    app.post('/staff/deleteStaffById', authJwt.verifyToken, StaffController.deleteStaffById);
    app.post('/staff/insertStaffRegalia', authJwt.verifyToken, StaffController.insertStaffRegalia);
    app.post('/staff/updateStaffRegaliaById', authJwt.verifyToken, StaffController.updateStaffRegaliaById);
    app.post('/staff/insertUploadStaff', authJwt.verifyToken, StaffController.insertUploadStaff);
}
