// routes/base/title.route.js

const { authJwt } = require("../../middlewares");
const { SubDirectorController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/sub-director/getSubDirectorBy', authJwt.verifyToken, SubDirectorController.getSubDirectorBy);
    app.post('/sub-director/getSubDirectorByAcademicYear', authJwt.verifyToken, SubDirectorController.getSubDirectorByAcademicYear);
    app.post('/sub-director/insertSubDirector', authJwt.verifyToken, SubDirectorController.insertSubDirector);
    app.post('/sub-director/updateSubDirectorById', authJwt.verifyToken, SubDirectorController.updateSubDirectorById);
    app.post('/sub-director/deleteSubDirectorById', authJwt.verifyToken, SubDirectorController.deleteSubDirectorById);
    // ... Add more routes as needed
};
