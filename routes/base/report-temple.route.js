// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportTempleController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-temple/getReportTempleBy', ReportTempleController.getReportTempleBy);

    // ... Add more routes as needed
};
