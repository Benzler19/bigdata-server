const { authJwt } = require("../../middlewares");
const { ReportCurriculumController } = require('../../controllers');

module.exports = function (app) {
    app.post('/report-curriculum/getReportCurriculumBy', authJwt.verifyToken, ReportCurriculumController.getReportCurriculumBy);
    app.post('/report-curriculum/getReportCurriculumAllBy', ReportCurriculumController.getReportCurriculumAllBy);
}
