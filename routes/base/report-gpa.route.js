const { authJwt } = require("../../middlewares");
const { ReportGpaController } = require('../../controllers');

module.exports = function (app) {
    app.post('/report-gpa/getReportGpaBy',  ReportGpaController.getReportGpaBy);
    app.post('/report-gpa/getReportGpaChartBy',  ReportGpaController.getReportGpaChartBy);
}
