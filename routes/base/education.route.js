// routes/base/Education.route.js

const { authJwt } = require("../../middlewares");
const { EducationController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/education/getEducationBy', authJwt.verifyToken, EducationController.getEducationBy);
    app.post('/education/getEducationById', authJwt.verifyToken, EducationController.getEducationById);
    app.post('/education/insertEducation', authJwt.verifyToken, EducationController.insertEducation);
    app.post('/education/updateEducationById', authJwt.verifyToken, EducationController.updateEducationById);
    app.post('/education/deleteEducationById', authJwt.verifyToken, EducationController.deleteEducationById);
    // ... Add more routes as needed
};
