// routes/base/Criterion.route.js

const { authJwt } = require("../../middlewares");
const { CriterionController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/criterion/getCriterionBy', authJwt.verifyToken, CriterionController.getCriterionBy);
    app.post('/criterion/getCriterionById', authJwt.verifyToken, CriterionController.getCriterionById);
    app.post('/criterion/insertCriterion', authJwt.verifyToken, CriterionController.insertCriterion);
    app.post('/criterion/updateCriterionById', authJwt.verifyToken, CriterionController.updateCriterionById);
    app.post('/criterion/deleteCriterionById', authJwt.verifyToken, CriterionController.deleteCriterionById);
    // ... Add more routes as needed
};
