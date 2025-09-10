// routes/base/Analysis.route.js

const { authJwt } = require("../../middlewares");
const { AnalysisController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/analysis/getAnalysisBy', authJwt.verifyToken, AnalysisController.getAnalysisBy);
    app.post('/analysis/getAnalysisById', authJwt.verifyToken, AnalysisController.getAnalysisById);
    app.post('/analysis/insertAnalysis', authJwt.verifyToken, AnalysisController.insertAnalysis);
    app.post('/analysis/updateAnalysisById', authJwt.verifyToken, AnalysisController.updateAnalysisById);
    app.post('/analysis/deleteAnalysisById', authJwt.verifyToken, AnalysisController.deleteAnalysisById);
    // ... Add more routes as needed
};
