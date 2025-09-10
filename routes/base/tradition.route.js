// routes/base/Tradition.route.js

const { authJwt } = require("../../middlewares");
const { TraditionController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/tradition/getTraditionBy', authJwt.verifyToken, TraditionController.getTraditionBy);
    app.post('/tradition/getTraditionById', authJwt.verifyToken, TraditionController.getTraditionById);
    app.post('/tradition/insertTradition', authJwt.verifyToken, TraditionController.insertTradition);
    app.post('/tradition/updateTraditionById', authJwt.verifyToken, TraditionController.updateTraditionById);
    app.post('/tradition/deleteTraditionById', authJwt.verifyToken, TraditionController.deleteTraditionById);
    // ... Add more routes as needed
};
