// routes/base/AcaCenBasic.route.js

const { authJwt } = require("../../middlewares");
const { AcaCenBasicController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/aca-cen-basic/getAcaCenBasicBy', authJwt.verifyToken, AcaCenBasicController.getAcaCenBasicBy);
    app.post('/aca-cen-basic/getAcaCenBasicById', authJwt.verifyToken, AcaCenBasicController.getAcaCenBasicById);
    app.post('/aca-cen-basic/insertAcaCenBasic', authJwt.verifyToken, AcaCenBasicController.insertAcaCenBasic);
    app.post('/aca-cen-basic/updateAcaCenBasicById', authJwt.verifyToken, AcaCenBasicController.updateAcaCenBasicById);
    app.post('/aca-cen-basic/deleteAcaCenBasicById', authJwt.verifyToken, AcaCenBasicController.deleteAcaCenBasicById);
    // ... Add more routes as needed
};
