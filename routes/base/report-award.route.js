// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportAwardController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-award/getReportAwardBy', ReportAwardController.getReportAwardBy);
    app.post('/report-award/getReportEventBy', ReportAwardController.getReportEventBy);
    app.post('/report-award/getReportAwardBureauBy', ReportAwardController.getReportAwardBureauBy);
    app.post('/report-award/getReportAwardBureauAndSchoolBy', ReportAwardController.getReportAwardBureauAndSchoolBy);


    // ... Add more routes as needed
};
