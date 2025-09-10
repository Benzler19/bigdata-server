// routes/base/Education_type.route.js

const { authJwt } = require("../../middlewares");
const { EducationTypeController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/education-type/getEducationTypeBy', authJwt.verifyToken, EducationTypeController.getEducationTypeBy);
    app.post('/education-type/getEducationTypeById', authJwt.verifyToken, EducationTypeController.getEducationTypeById);
    app.post('/education-type/insertEducationType', authJwt.verifyToken, EducationTypeController.insertEducationType);
    app.post('/education-type/updateEducationTypeById', authJwt.verifyToken, EducationTypeController.updateEducationTypeById);
    app.post('/education-type/deleteEducationTypeById', authJwt.verifyToken, EducationTypeController.deleteEducationTypeById);
    // ... Add more routes as needed
};
