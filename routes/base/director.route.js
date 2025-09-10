// routes/base/title.route.js

const { authJwt } = require("../../middlewares");
const { DirectorController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/director/getDirectorBy', authJwt.verifyToken, DirectorController.getDirectorBy);
    app.post('/director/getDirectorByAcademicYear', authJwt.verifyToken, DirectorController.getDirectorByAcademicYear);
    app.post('/director/insertDirector', authJwt.verifyToken, DirectorController.insertDirector);
    app.post('/director/updateDirectorById', authJwt.verifyToken, DirectorController.updateDirectorById);
    app.post('/director/deleteDirectorById', authJwt.verifyToken, DirectorController.deleteDirectorById);
    // ... Add more routes as needed
};
