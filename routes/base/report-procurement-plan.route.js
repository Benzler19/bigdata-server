// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportProcurementPlanController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-procurement-plan/getReporProcurementPlanBy', ReportProcurementPlanController.getReporProcurementPlanBy);
    app.post('/report-procurement-plan/getReportProcurementPlanYear', ReportProcurementPlanController.getReportProcurementPlanYear);

    // ... Add more routes as needed
};
