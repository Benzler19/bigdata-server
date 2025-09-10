// routes/base/Activity.route.js

const { authJwt } = require("../../middlewares");
const { EstimateController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/estimate/getEstimateBy', authJwt.verifyToken, EstimateController.getEstimateBy);
    app.post('/estimate/getEstimateById', authJwt.verifyToken, EstimateController.getEstimateById);
    app.post('/estimate/insertEstimate', authJwt.verifyToken, EstimateController.insertEstimate);
    app.post('/estimate/updateEstimateById', authJwt.verifyToken, EstimateController.updateEstimateById);
    app.post('/estimate/deleteEstimateById', authJwt.verifyToken, EstimateController.deleteEstimateById);
    // ... Add more routes as needed
};
