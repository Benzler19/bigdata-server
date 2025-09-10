// routes/base/Regalia.route.js

const { authJwt } = require("../../middlewares");
const { RegaliaController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/regalia/getRegaliaBy', authJwt.verifyToken, RegaliaController.getRegaliaBy);
    app.post('/regalia/insertRegalia', authJwt.verifyToken, RegaliaController.insertRegalia);
    app.post('/regalia/deleteRegaliaById', authJwt.verifyToken, RegaliaController.deleteRegaliaById);
    // ... Add more routes as needed
};
