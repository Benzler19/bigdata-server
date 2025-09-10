// routes/base/school.route.js

const { authJwt } = require("../../middlewares");
const { SchoolController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/school/getSchoolBy', authJwt.verifyToken, SchoolController.getSchoolBy);
    app.post('/school/getOnlySchoolBy', authJwt.verifyToken, SchoolController.getOnlySchoolBy);
    app.post('/school/getSchoolCheckBy', authJwt.verifyToken, SchoolController.getSchoolCheckBy);
    app.post('/school/getSchoolById', authJwt.verifyToken, SchoolController.getSchoolById);
    app.post('/school/getSchoolWuthGroupById', authJwt.verifyToken, SchoolController.getSchoolWuthGroupById);
    app.post('/school/insertSchool', authJwt.verifyToken, SchoolController.insertSchool);
    app.post('/school/updateSchoolById', authJwt.verifyToken, SchoolController.updateSchoolById);
    app.post('/school/deleteSchoolById', authJwt.verifyToken, SchoolController.deleteSchoolById);
    app.post('/school/insertSchoolAddress', authJwt.verifyToken, SchoolController.insertSchoolAddress);
    app.post('/school/updateSchoolAddressById', authJwt.verifyToken, SchoolController.updateSchoolAddressById);
    // ... Add more routes as needed
};
