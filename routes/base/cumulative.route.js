// routes/base/Cumulative.route.js

const { authJwt } = require("../../middlewares");
const { CumulativeController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/cumulative/getcumulativeBy', authJwt.verifyToken, CumulativeController.getCumulativeBy);
    app.post('/cumulative/getcumulativeById', authJwt.verifyToken, CumulativeController.getCumulativeById);
    app.post('/cumulative/insertcumulative', authJwt.verifyToken, CumulativeController.insertCumulative);
    app.post('/cumulative/updatecumulativeById', authJwt.verifyToken, CumulativeController.updateCumulativeById);
    app.post('/cumulative/deletecumulativeById', authJwt.verifyToken, CumulativeController.deleteCumulativeById);
    // ... Add more routes as needed
};
