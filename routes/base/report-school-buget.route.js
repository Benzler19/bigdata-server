// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportSchoolBugetController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-school-buget/getReportSchoolBugetBy', ReportSchoolBugetController.getReportSchoolBugetBy);
    
    // ... Add more routes as needed
};
