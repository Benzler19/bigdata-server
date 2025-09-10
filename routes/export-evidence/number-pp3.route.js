// routes/base/NumberPP3.route.js

const { authJwt } = require("../../middlewares");
const { NumberPP3Controller } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/number-pp3/getExportPP3CreditBy', authJwt.verifyToken, NumberPP3Controller.getExportPP3CreditBy);
    app.post('/number-pp3/getMaxReadAnalysis', authJwt.verifyToken, NumberPP3Controller.getMaxReadAnalysis);
    app.post('/number-pp3/getNumberPP3By', authJwt.verifyToken, NumberPP3Controller.getNumberPP3By);
    app.post('/number-pp3/getNumberPP3ById', authJwt.verifyToken, NumberPP3Controller.getNumberPP3ById);
    app.post('/number-pp3/insertNumberPP3', authJwt.verifyToken, NumberPP3Controller.insertNumberPP3);
    app.post('/number-pp3/updateNumberPP3ById', authJwt.verifyToken, NumberPP3Controller.updateNumberPP3ById);
    app.post('/number-pp3/deleteNumberPP3ById', authJwt.verifyToken, NumberPP3Controller.deleteNumberPP3ById);
    // ... Add more routes as needed
};
