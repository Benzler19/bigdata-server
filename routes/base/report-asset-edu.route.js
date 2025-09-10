// routes/base/AssetEdu.route.js

const { authJwt } = require("../../middlewares");
const { ReportAssetEduController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/report-asset-edu/getReportAssetEduBy', ReportAssetEduController.getReportAssetEduBy);

    // ... Add more routes as needed
};
