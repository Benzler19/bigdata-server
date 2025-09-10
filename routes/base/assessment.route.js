// routes/base/assessment.route.js

const { authJwt } = require("../../middlewares");
const { AssessmentController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/assessment/getAssessmentBy', authJwt.verifyToken, AssessmentController.getAssessmentBy);
    app.post('/assessment/getAssessmentById', authJwt.verifyToken, AssessmentController.getAssessmentById);
    app.post('/assessment/insertAssessment', authJwt.verifyToken, AssessmentController.insertAssessment);
    app.post('/assessment/updateAssessmentById', authJwt.verifyToken, AssessmentController.updateAssessmentById);
    app.post('/assessment/deleteAssessmentById', authJwt.verifyToken, AssessmentController.deleteAssessmentById);
    // ... Add more routes as needed
};
