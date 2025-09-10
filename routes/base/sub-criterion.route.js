// routes/base/SubCriterion.route.js

const { authJwt } = require("../../middlewares");
const { SubCriterionController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/sub-criterion/getSubCriterionBy', authJwt.verifyToken, SubCriterionController.getSubCriterionBy);
    app.post('/sub-criterion/getSubCriterionById', authJwt.verifyToken, SubCriterionController.getSubCriterionById);
    app.post('/sub-criterion/insertSubCriterion', authJwt.verifyToken, SubCriterionController.insertSubCriterion);
    app.post('/sub-criterion/updateSubCriterionById', authJwt.verifyToken, SubCriterionController.updateSubCriterionById);
    app.post('/sub-criterion/deleteSubCriterionById', authJwt.verifyToken, SubCriterionController.deleteSubCriterionById);
    // ... Add more routes as needed
};
