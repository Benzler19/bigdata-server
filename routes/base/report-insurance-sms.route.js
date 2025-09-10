// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportInsuranceSmsController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-insurance-sms/getReportInsuranceSmsBy', ReportInsuranceSmsController.getReportInsuranceSmsBy);
    app.post('/report-insurance-sms/getReportInsuranceSmsById', ReportInsuranceSmsController.getReportInsuranceSmsById);
    app.post('/report-insurance-sms/insertReportInsuranceSms', ReportInsuranceSmsController.insertReportInsuranceSms);
    app.post('/report-insurance-sms/updateReportInsuranceSmsById', ReportInsuranceSmsController.updateReportInsuranceSmsById);
    app.post('/report-insurance-sms/deleteReportInsuranceSmsById', ReportInsuranceSmsController.deleteReportInsuranceSmsById);


    // ... Add more routes as needed
};
