const { authJwt } = require("../../middlewares");
const { PublicUtilitiesController } = require('../../controllers');

module.exports = function (app) {
    app.post('/public-utilities/getPublicUtilitiesBy', authJwt.verifyToken, PublicUtilitiesController.getPublicUtilitiesBy);
    app.post('/public-utilities/getPublicUtilitiesById', authJwt.verifyToken, PublicUtilitiesController.getPublicUtilitiesById);
    app.post('/public-utilities/updatePublicUtilitiesById', authJwt.verifyToken, PublicUtilitiesController.updatePublicUtilitiesById);
    app.post('/public-utilities/insertPublicUtilities', authJwt.verifyToken, PublicUtilitiesController.insertPublicUtilities);
    app.post('/public-utilities/deletePublicUtilitiesById', authJwt.verifyToken, PublicUtilitiesController.deletePublicUtilitiesById);
}
