// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportTalenController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-talen/getReportTalenBy', ReportTalenController.getReportTalenBy);

    // ... Add more routes as needed
};
