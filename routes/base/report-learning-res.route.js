const { authJwt } = require("../../middlewares");
const { ReportLearningResController } = require('../../controllers');

module.exports = function (app) {
    app.post('/report-learning-res/getReportLearningResBy', authJwt.verifyToken, ReportLearningResController.getReportLearningResBy);
}
