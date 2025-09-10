// routes/base/org_chart.route.js

const { authJwt } = require("../../middlewares");
const { OrgChartController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/org-chart/getOrgChartBy', authJwt.verifyToken, OrgChartController.getOrgChartBy);
    app.post('/org-chart/getOrgChartById', authJwt.verifyToken, OrgChartController.getOrgChartById);
    app.post('/org-chart/insertOrgChart', authJwt.verifyToken, OrgChartController.insertOrgChart);
    app.post('/org-chart/updateOrgChartById', authJwt.verifyToken, OrgChartController.updateOrgChartById);
    app.post('/org-chart/deleteOrgChartById', authJwt.verifyToken, OrgChartController.deleteOrgChartById);
    // ... Add more routes as needed
};
