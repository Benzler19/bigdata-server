// routes/base/SubAnalysis.route.js

const { authJwt } = require("../../middlewares");
const { SubAnalysisController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/sub-analysis/getSubAnalysisBy', authJwt.verifyToken, SubAnalysisController.getSubAnalysisBy);
    app.post('/sub-analysis/getSubAnalysisById', authJwt.verifyToken, SubAnalysisController.getSubAnalysisById);
    app.post('/sub-analysis/insertSubAnalysis', authJwt.verifyToken, SubAnalysisController.insertSubAnalysis);
    app.post('/sub-analysis/updateSubAnalysisById', authJwt.verifyToken, SubAnalysisController.updateSubAnalysisById);
    app.post('/sub-analysis/deleteSubAnalysisById', authJwt.verifyToken, SubAnalysisController.deleteSubAnalysisById);
    // ... Add more routes as needed
};
