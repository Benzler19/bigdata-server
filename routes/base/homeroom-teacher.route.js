// routes/base/geographies.route.js

const { authJwt } = require("../../middlewares");
const { HomeroomTeacherController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions
    
    app.post('/homeroom-teacher/getHomeroomTeacherBy',  HomeroomTeacherController.getHomeroomTeacherBy);
    app.post('/homeroom-teacher/getHomeroomTeacherById',  HomeroomTeacherController.getHomeroomTeacherById);
    app.post('/homeroom-teacher/insertHomeroomTeacher',  HomeroomTeacherController.insertHomeroomTeacher);
    app.post('/homeroom-teacher/updateHomeroomTeacherById',  HomeroomTeacherController.updateHomeroomTeacherById);
    app.post('/homeroom-teacher/deleteHomeroomTeacherById', HomeroomTeacherController.deleteHomeroomTeacherById);
    app.post('/homeroom-teacher/getHomeroomStudentBy', HomeroomTeacherController.getHomeroomStudentBy);
    // ... Add more routes as needed
};
