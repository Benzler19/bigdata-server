const { authJwt } = require("../../middlewares");
const { ReportEduDevPlanController } = require('../../controllers');

module.exports = function (app) {
    app.post('/report-edu-dev-plan/getReportEduDevPlanBy', authJwt.verifyToken, ReportEduDevPlanController.getReportEduDevPlanBy);
}
