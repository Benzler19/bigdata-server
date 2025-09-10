// routes/base/award.route.js

const { authJwt } = require("../../middlewares");
const { AwardController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/award/getAwardBy',authJwt.verifyToken, AwardController.getAwardBy);
    app.post('/award/getAwardById',authJwt.verifyToken, AwardController.getAwardById);
    app.post('/award/insertAward',authJwt.verifyToken, AwardController.insertAward);
    app.post('/award/updateAwardById',authJwt.verifyToken, AwardController.updateAwardById);
    app.post('/award/deleteAwardById',authJwt.verifyToken, AwardController.deleteAwardById);
    app.post('/award/insertStudentInAwardSet',authJwt.verifyToken, AwardController.insertStudentInAwardSet);
    app.post('/award/deleteStudentInAwardAllById',authJwt.verifyToken, AwardController.deleteStudentInAwardAllById);
    app.post('/award/updateStudentInAwardById',authJwt.verifyToken, AwardController.updateStudentInAwardById);
    // ... Add more routes as needed
};
