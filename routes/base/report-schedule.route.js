// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportSchedulelController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-schedule/getReportSchedulelBy', ReportSchedulelController.getReportSchedulelBy);
    app.post('/report-schedule/getReportSchedulelClassRoomBy', ReportSchedulelController.getReportSchedulelClassRoomBy);
    
    // ... Add more routes as needed
};
