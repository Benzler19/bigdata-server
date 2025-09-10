// routes/base/Provinces.route.js

const { authJwt } = require("../../middlewares");
const { ProvincesController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/provinces/getProvincesBy', authJwt.verifyToken, ProvincesController.getProvincesBy);
    app.post('/provinces/getProvincesById', authJwt.verifyToken, ProvincesController.getProvincesById);
    app.post('/provinces/insertProvinces', authJwt.verifyToken, ProvincesController.insertProvinces);
    app.post('/provinces/updateProvincesById', authJwt.verifyToken, ProvincesController.updateProvincesById);
    app.post('/provinces/deleteProvincesById', authJwt.verifyToken, ProvincesController.deleteProvincesById);
    // ... Add more routes as needed
};
