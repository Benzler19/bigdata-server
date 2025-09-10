// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportPerformanceController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-performance/getReportPerformanceBy', ReportPerformanceController.getReportPerformanceBy);

    // ... Add more routes as needed
};
