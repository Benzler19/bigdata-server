// routes/base/learningSubGroup.route.js

const { authJwt } = require("../../middlewares");
const { StudentAssessmentController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/student_assessment_student/getStudentAssessmentBy',  StudentAssessmentController.getStudentAssessmentBy);
    app.post('/student_assessment_student/getStudentAssessmentId',  StudentAssessmentController.getStudentAssessmentId);
    app.post('/student_assessment_student/insertStudentAssessment',  StudentAssessmentController.insertStudentAssessment);
    app.post('/student_assessment_student/updateStudentAssessmentId',  StudentAssessmentController.updateStudentAssessmentId);
    app.post('/student_assessment_student/deleteStudentAssessmentId',  StudentAssessmentController.deleteStudentAssessmentId);
    app.post('/student_assessment_student/getStudentAssessmentStudentBy',  StudentAssessmentController.getStudentAssessmentStudentBy);
    // ... Add more routes as needed
};
