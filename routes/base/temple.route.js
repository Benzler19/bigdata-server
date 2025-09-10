// routes/base/temple.route.js

const { authJwt } = require("../../middlewares");
const { TempleController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/temple/getTempleBy', authJwt.verifyToken, TempleController.getTempleBy);
    app.post('/temple/getTempleById', authJwt.verifyToken, TempleController.getTempleById);
    app.post('/temple/insertTemple', authJwt.verifyToken, TempleController.insertTemple);
    app.post('/temple/updateTempleById', authJwt.verifyToken, TempleController.updateTempleById);
    app.post('/temple/deleteTempleById', authJwt.verifyToken, TempleController.deleteTempleById);
    app.post('/temple/insertTempleWithDistrict', authJwt.verifyToken,TempleController.insertTempleWithDistrict);
    app.post('/temple/updateTempleWithDistrict', authJwt.verifyToken,TempleController.updateTempleWithDistrict);
    
    // ... Add more routes as needed
};