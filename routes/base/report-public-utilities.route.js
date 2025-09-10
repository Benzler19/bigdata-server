const { authJwt } = require("../../middlewares");
const { ReportPublicUtilitiesController } = require('../../controllers');

module.exports = function (app) {
    app.post('/report-public-utilities/getReportPublicUtilitiesBy', authJwt.verifyToken, ReportPublicUtilitiesController.getReportPublicUtilitiesBy);
    app.post('/report-public-utilities/getReportPublicUtilitiesTotalBy', authJwt.verifyToken, ReportPublicUtilitiesController.getReportPublicUtilitiesTotalBy);
    app.post('/report-public-utilities/getReportPublicUtilitiesAllSchoolBy', authJwt.verifyToken, ReportPublicUtilitiesController.getReportPublicUtilitiesAllSchoolBy);
}
