// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportAccumulatedPayController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-accumulated-pay/getReportAccumulatedPayBy', ReportAccumulatedPayController.getReportAccumulatedPayBy);
    app.post('/report-accumulated-pay/getReportAccumulatedPayYear', ReportAccumulatedPayController.getReportAccumulatedPayYear);
    // ... Add more routes as needed
};
