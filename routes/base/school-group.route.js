// routes/base/schoolGroup.route.js

const { authJwt } = require("../../middlewares");
const { SchoolGroupController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/school-group/getSchoolGroupBy', authJwt.verifyToken, SchoolGroupController.getSchoolGroupBy);
    app.post('/school-group/getSchoolGroupById', authJwt.verifyToken, SchoolGroupController.getSchoolGroupById);
    app.post('/school-group/insertSchoolGroup', SchoolGroupController.insertSchoolGroup);
    app.post('/school-group/updateSchoolGroupById', authJwt.verifyToken, SchoolGroupController.updateSchoolGroupById);
    app.post('/school-group/deleteSchoolGroupById', authJwt.verifyToken, SchoolGroupController.deleteSchoolGroupById);
    app.post('/school-group/getSchoolGroupBySchool', authJwt.verifyToken, SchoolGroupController.getSchoolGroupBySchool);
    // ... Add more routes as needed
};
