

const { authJwt } = require("../../middlewares");
const { InsigniaController } = require('../../controllers');

module.exports = function (app) {
   

    app.post('/insignia/getInsigniaBy',authJwt.verifyToken, InsigniaController.getInsigniaBy);
    app.post('/insignia/getInsigniaById',authJwt.verifyToken, InsigniaController.getInsigniaById);
    app.post('/insignia/insertInsignia', authJwt.verifyToken, InsigniaController.insertInsignia);
    app.post('/insignia/updateInsigniaById', authJwt.verifyToken, InsigniaController.updateInsigniaById);
    app.post('/insignia/deleteInsigniaById', authJwt.verifyToken, InsigniaController.deleteInsigniaById);

};
