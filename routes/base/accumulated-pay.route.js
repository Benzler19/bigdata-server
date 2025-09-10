// routes/base/Activity.route.js

const { authJwt } = require("../../middlewares");
const { AccumulatedPayController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/accumulated-pay/getAccumulatedPayBy', authJwt.verifyToken, AccumulatedPayController.getAccumulatedPayBy);
    app.post('/accumulated-pay/getAccumulatedPayById', authJwt.verifyToken,  AccumulatedPayController.getAccumulatedPayById);
    app.post('/accumulated-pay/insertAccumulatedPay', authJwt.verifyToken, AccumulatedPayController.insertAccumulatedPay);
    app.post('/accumulated-pay/updateAccumulatedPayById', authJwt.verifyToken, AccumulatedPayController.updateAccumulatedPayById);
    app.post('/accumulated-pay/deleteAccumulatedPayById', authJwt.verifyToken, AccumulatedPayController.deleteAccumulatedPayById);
    // ... Add more routes as needed
};