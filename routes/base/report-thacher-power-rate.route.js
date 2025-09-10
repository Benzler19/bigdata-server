// routes/base/ThacherPowerRate.route.js

const { authJwt } = require("../../middlewares");
const { ReportThacherPowerRateController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-thacher-power-rate/getReportThacherPowerRateBy', ReportThacherPowerRateController.getReportThacherPowerRateBy);

    // ... Add more routes as needed
};
