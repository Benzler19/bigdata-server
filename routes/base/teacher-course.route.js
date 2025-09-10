// routes/base/TeacherCourse.route.js

const { authJwt } = require("../../middlewares");
const { TeacherCourseController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/teacher-course/getTeacherCourseBy', authJwt.verifyToken, TeacherCourseController.getTeacherCourseBy);
    app.post('/teacher-course/getTeacherCourseById', authJwt.verifyToken, TeacherCourseController.getTeacherCourseById);
    app.post('/teacher-course/insertTeacherCourse', authJwt.verifyToken, TeacherCourseController.insertTeacherCourse);
    app.post('/teacher-course/updateTeacherCourseById', authJwt.verifyToken, TeacherCourseController.updateTeacherCourseById);
    app.post('/teacher-course/deleteTeacherCourseById', authJwt.verifyToken, TeacherCourseController.deleteTeacherCourseById);
    // ... Add more routes as needed
};
