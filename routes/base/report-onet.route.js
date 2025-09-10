// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportOnetController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-onet/getReportOnetBy', ReportOnetController.getReportOnetBy);
    app.post('/report-onet/getReportOnetAVGBy', ReportOnetController.getReportOnetAVGBy);


    // ... Add more routes as needed
};
