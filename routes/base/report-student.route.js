// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportStudentController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-student/getReportStudentlBy', ReportStudentController.getReportStudentlBy);
    app.post('/report-student/getReportStudentAmountBy', ReportStudentController.getReportStudentAmountBy);
    app.post('/report-student/getReportStudentTalenBy', ReportStudentController.getReportStudentTalenBy);
    app.post('/report-student/getReportStudentDefectivenessBy', ReportStudentController.getReportStudentDefectivenessBy);
    app.post('/report-student/getReportStudentScholarshipBy', ReportStudentController.getReportStudentScholarshipBy);
    app.post('/report-student/getReportStudentAwardBy', ReportStudentController.getReportStudentAwardBy);

    // ... Add more routes as needed
};
