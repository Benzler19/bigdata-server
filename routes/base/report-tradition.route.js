// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportTraditionController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-tradition/getReportTraditionYearBy', ReportTraditionController.getReportTraditionYearBy);
    app.post('/report-tradition/getReportTraditionBy', ReportTraditionController.getReportTraditionBy);
    // app.post('/report-tradition/getReportTraditionMonthBy', ReportTraditionController.getReportTraditionMonthBy);
    // ... Add more routes as needed
};
