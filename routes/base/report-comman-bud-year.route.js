// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportCommanBudYearController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-comman-bud-year/getReportCommanBudYearBy', ReportCommanBudYearController.getReportCommanBudYearBy);

    // ... Add more routes as needed
};
