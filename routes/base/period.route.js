// routes/base/Period.route.js

const { authJwt } = require("../../middlewares");
const { PeriodController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/period/getPeriodBy', authJwt.verifyToken, PeriodController.getPeriodBy);
    app.post('/period/getPeriodById', authJwt.verifyToken, PeriodController.getPeriodById);
    app.post('/period/insertPeriod', authJwt.verifyToken, PeriodController.insertPeriod);
    app.post('/period/updatePeriodById', authJwt.verifyToken, PeriodController.updatePeriodById);
    app.post('/period/deletePeriodById', authJwt.verifyToken, PeriodController.deletePeriodById);
    // ... Add more routes as needed
};
