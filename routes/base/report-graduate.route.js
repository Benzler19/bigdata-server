// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportGraduateController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-grauate/getReportGraduateBy', ReportGraduateController.getReportGraduateBy);

    // ... Add more routes as needed
};
