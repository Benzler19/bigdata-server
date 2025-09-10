const { authJwt } = require("../../middlewares");
const { ReportStudentNeedHelpController } = require('../../controllers');

module.exports = function (app) {
    app.post('/report-student-need-help/getReportStudentNeedHelpBy', authJwt.verifyToken, ReportStudentNeedHelpController.getReportStudentNeedHelpBy);
}
