// routes/base/award.route.js

const { authJwt } = require("../../middlewares");
const { StudentInScholarshipController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/student-in-scholarship/getStudentInScholarshipBy', StudentInScholarshipController.getStudentInScholarshipBy);
    app.post('/student-in-scholarship/getStudentInScholarshipById', StudentInScholarshipController.getStudentInScholarshipById);
    app.post('/student-in-scholarship/insertStudentInScholarship', StudentInScholarshipController.insertStudentInScholarship);
    app.post('/student-in-scholarship/updateStudentInScholarshipById', StudentInScholarshipController.updateStudentInScholarshipById);
    app.post('/student-in-scholarship/deleteStudentInScholarshipById', StudentInScholarshipController.deleteStudentInScholarshipById);
    app.post('/student-in-scholarship/deleteAllStudentInScholarshipById', StudentInScholarshipController.deleteAllStudentInScholarshipById);
    // ... Add more routes as needed
};
