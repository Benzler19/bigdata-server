// routes/base/geographies.route.js

const { authJwt } = require("../../middlewares");
const { GeographiesController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/geographies/getGeographiesBy', authJwt.verifyToken, GeographiesController.getGeographiesBy);
    app.post('/geographies/getGeographiesById', authJwt.verifyToken, GeographiesController.getGeographiesById);
    app.post('/geographies/insertGeographies', authJwt.verifyToken, GeographiesController.insertGeographies);
    app.post('/geographies/updateGeographiesById', authJwt.verifyToken, GeographiesController.updateGeographiesById);
    app.post('/geographies/deleteGeographiesById', authJwt.verifyToken, GeographiesController.deleteGeographiesById);
    // ... Add more routes as needed
};
