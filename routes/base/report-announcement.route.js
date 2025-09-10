// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportAnnouncementController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-announcement/getReportAnnouncementYearBy', ReportAnnouncementController.getReportAnnouncementYearBy);
    app.post('/report-announcement/getReportAnnouncementBy', ReportAnnouncementController.getReportAnnouncementBy);


    // ... Add more routes as needed
};
