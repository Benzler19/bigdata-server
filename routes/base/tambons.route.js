// routes/base/district.route.js

const { authJwt } = require("../../middlewares");
const { TambonsController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/tambons/getTambonsBy', authJwt.verifyToken, TambonsController.getTambonsBy);
    app.post('/tambons/getTambonsById', authJwt.verifyToken, TambonsController.getTambonsById);
    app.post('/tambons/getTambonsByIdAmphures', authJwt.verifyToken, TambonsController.getTambonsByIdAmphures);
    app.post('/tambons/insertTambons', authJwt.verifyToken, TambonsController.insertTambons);
    app.post('/tambons/updateTambonsById', authJwt.verifyToken, TambonsController.updateTambonsById);
    app.post('/tambons/deleteTambonsById', authJwt.verifyToken, TambonsController.deleteTambonsById);
    // ... Add more routes as needed
};
