// routes/base/PurPlan.route.js

const { authJwt } = require("../../middlewares");
const { ReportPersonelController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-personel/getReportPersonelBy', ReportPersonelController.getReportPersonelBy);
    app.post('/report-personel/getReportPersonelAmountPersonelBy', ReportPersonelController.getReportPersonelAmountPersonelBy);
    app.post('/report-personel/getReportPersonelAmountRetireBy', ReportPersonelController.getReportPersonelAmountRetireBy);
    app.post('/report-personel/getReportPersonelAmountMoveBy', ReportPersonelController.getReportPersonelAmountMoveBy);
    app.post('/report-personel/getReportPersonelAmountGroupSubjectBy', ReportPersonelController.getReportPersonelAmountGroupSubjectBy);
    app.post('/report-personel/getReportPersonelAmountPositionBy', ReportPersonelController.getReportPersonelAmountPositionBy);

    // ... Add more routes as needed
};
