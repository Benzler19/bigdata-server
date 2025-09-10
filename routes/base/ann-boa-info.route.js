// routes/base/AnnBoaInfo.route.js

const { authJwt } = require("../../middlewares");
const { AnnBoaInfoController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/ann-boa-info/getAnnBoaInfoBy', authJwt.verifyToken, AnnBoaInfoController.getAnnBoaInfoBy);
    app.post('/ann-boa-info/getAnnBoaInfoById', authJwt.verifyToken, AnnBoaInfoController.getAnnBoaInfoById);
    app.post('/ann-boa-info/insertAnnBoaInfo', authJwt.verifyToken, AnnBoaInfoController.insertAnnBoaInfo);
    app.post('/ann-boa-info/updateAnnBoaInfoById', authJwt.verifyToken, AnnBoaInfoController.updateAnnBoaInfoById);
    app.post('/ann-boa-info/deleteAnnBoaInfoById', authJwt.verifyToken, AnnBoaInfoController.deleteAnnBoaInfoById);
    // ... Add more routes as needed
};
