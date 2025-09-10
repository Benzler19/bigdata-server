// routes/base/classroom.route.js

const { authJwt } = require("../../middlewares");
const { CommanBudYearController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/comman-bud-year/getCommanBudYearBy', authJwt.verifyToken, CommanBudYearController.getCommanBudYearBy);
    app.post('/comman-bud-year/getCommanBudYearById', authJwt.verifyToken, CommanBudYearController.getCommanBudYearById);
    app.post('/comman-bud-year/insertCommanBudYear', authJwt.verifyToken, CommanBudYearController.insertCommanBudYear);
    app.post('/comman-bud-year/updateCommanBudYearById', authJwt.verifyToken, CommanBudYearController.updateCommanBudYearById);
    app.post('/comman-bud-year/deleteCommanBudYearById', authJwt.verifyToken, CommanBudYearController.deleteCommanBudYearById);
    // ... Add more routes as needed
};
