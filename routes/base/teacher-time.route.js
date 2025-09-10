const { authJwt } = require("../../middlewares");
const { TeacherTimeController } = require('../../controllers');

module.exports = function (app) {
    
    app.post('/teacher-time/getTeacherTimeBy', authJwt.verifyToken, TeacherTimeController.getTeacherTimeBy);
    app.post('/teacher-time/getTeacherTimeSummaryBy', authJwt.verifyToken, TeacherTimeController.getTeacherTimeSummaryBy);
    app.post('/teacher-time/getTeacherTimeBySubClass', authJwt.verifyToken, TeacherTimeController.getTeacherTimeBySubClass);
    app.post('/teacher-time/getTeacherTimeSubjectBy', authJwt.verifyToken, TeacherTimeController.getTeacherTimeSubjectBy);
    app.post('/teacher-time/getTeacherTimeById', authJwt.verifyToken, TeacherTimeController.getTeacherTimeById);
    app.post('/teacher-time/insertTeacherTime', authJwt.verifyToken, TeacherTimeController.insertTeacherTime);
    app.post('/teacher-time/updateTeacherTimeById', authJwt.verifyToken, TeacherTimeController.updateTeacherTimeById);
    app.post('/teacher-time/deleteTeacherTimeById', authJwt.verifyToken, TeacherTimeController.deleteTeacherTimeById);
};