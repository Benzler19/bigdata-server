// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportPurPlanController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-pur-plan/getReportPurPlanBy', ReportPurPlanController.getReportPurPlanBy);

    // ... Add more routes as needed
};
