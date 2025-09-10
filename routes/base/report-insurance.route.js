// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportInsuranceController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-insurance/getReportInsuranceBy', ReportInsuranceController.getReportInsuranceBy);
    app.post('/report-insurance/getReportInsuranceById', ReportInsuranceController.getReportInsuranceById);
    app.post('/report-insurance/insertReportInsurance', ReportInsuranceController.insertReportInsurance);
    app.post('/report-insurance/updateReportInsuranceById', ReportInsuranceController.updateReportInsuranceById);
    app.post('/report-insurance/deleteReportInsuranceById', ReportInsuranceController.deleteReportInsuranceById);
    app.post('/report-insurance/getReportInsuranceAllBy', ReportInsuranceController.getReportInsuranceAllBy);


    // ... Add more routes as needed
};
