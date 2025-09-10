// routes/base/Amphures.route.js

const { authJwt } = require("../../middlewares");
const { AmphuresController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/amphures/getAmphuresBy', authJwt.verifyToken, AmphuresController.getAmphuresBy);
    app.post('/amphures/getAmphuresById', authJwt.verifyToken, AmphuresController.getAmphuresById);
    app.post('/amphures/getAmphuresByProvinceId', authJwt.verifyToken, AmphuresController.getAmphuresByProvinceId);
    app.post('/amphures/insertAmphures', authJwt.verifyToken, AmphuresController.insertAmphures);
    app.post('/amphures/updateAmphuresById', authJwt.verifyToken, AmphuresController.updateAmphuresById);
    app.post('/amphures/deleteAmphuresById', authJwt.verifyToken, AmphuresController.deleteAmphuresById);
    // ... Add more routes as needed
};
