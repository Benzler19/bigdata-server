// routes/base/Activity.route.js

const { authJwt } = require("../../middlewares");
const { PerformanceController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/performance/getPerformanceBy', authJwt.verifyToken, PerformanceController.getPerformanceBy);
    app.post('/performance/getPerformanceById', authJwt.verifyToken, PerformanceController.getPerformanceById);
    app.post('/performance/insertPerformance', authJwt.verifyToken, PerformanceController.insertPerformance);
    app.post('/performance/updatePerformanceById', authJwt.verifyToken, PerformanceController.updatePerformanceById);
    app.post('/performance/deletePerformanceById', authJwt.verifyToken, PerformanceController.deletePerformanceById);
    // ... Add more routes as needed
};