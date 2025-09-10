// routes/base/award.route.js

const { authJwt } = require("../../middlewares");
const { ScholarshipController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/scholarship/getScholarshipBy',authJwt.verifyToken, ScholarshipController.getScholarshipBy);
    app.post('/scholarship/getScholarshipById',authJwt.verifyToken, ScholarshipController.getScholarshipById);
    app.post('/scholarship/insertScholarship',authJwt.verifyToken, ScholarshipController.insertScholarship);
    app.post('/scholarship/updateScholarshipById',authJwt.verifyToken, ScholarshipController.updateScholarshipById);
    app.post('/scholarship/deleteScholarshipById',authJwt.verifyToken, ScholarshipController.deleteScholarshipById);
    app.post('/scholarship/insertStudentInScholarship',authJwt.verifyToken, ScholarshipController.insertStudentInScholarship);
    app.post('/scholarship/updateStudentInScholarshipById',authJwt.verifyToken, ScholarshipController.updateStudentInScholarshipById);
    app.post('/scholarship/deleteStudentInScholarshipAllById',authJwt.verifyToken, ScholarshipController.deleteStudentInScholarshipAllById);
    // ... Add more routes as needed
};
