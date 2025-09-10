// routes/base/district.route.js

const { authJwt } = require("../../middlewares");
const { WorkAwardController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/work-award/getWorkAwardBy', authJwt.verifyToken, WorkAwardController.getWorkAwardBy);
    app.post('/work-award/getWorkAwardById', authJwt.verifyToken, WorkAwardController.getWorkAwardById);
    app.post('/work-award/insertWorkAward', authJwt.verifyToken, WorkAwardController.insertWorkAward);
    app.post('/work-award/updateWorkAwardById', authJwt.verifyToken, WorkAwardController.updateWorkAwardById);
    app.post('/work-award/deleteWorkAwardById', authJwt.verifyToken, WorkAwardController.deleteWorkAwardById);
    // ... Add more routes as needed
};
