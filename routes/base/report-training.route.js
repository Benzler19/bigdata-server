// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportTrainingController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-training/getReportTrainningBy', ReportTrainingController.getReportTrainningBy);
    app.post('/report-training/getReportTrainningYear', ReportTrainingController.getReportTrainningYear);
    // ... Add more routes as needed
};
