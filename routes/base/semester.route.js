const { authJwt } = require("../../middlewares");
const { SemesterController } = require('../../controllers');

module.exports = function (app) {
    app.post('/semester/getSemesterBy', authJwt.verifyToken, SemesterController.getSemesterBy);
    app.post('/semester/getSemesterById', authJwt.verifyToken, SemesterController.getSemesterById);
    app.post('/semester/insertSemester', authJwt.verifyToken, SemesterController.insertSemester);
    app.post('/semester/updateSemesterById', authJwt.verifyToken, SemesterController.updateSemesterById);
    app.post('/semester/deleteSemesterById', authJwt.verifyToken, SemesterController.deleteSemesterById);
};
