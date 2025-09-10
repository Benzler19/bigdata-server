// routes/base/construction_info.route.js

const { authJwt } = require("../../middlewares");
const { ConstructionInfoController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/construction-info/getConstructionInfoBy', authJwt.verifyToken, ConstructionInfoController.getConstructionInfoBy);
    app.post('/construction-info/getConstructionInfoById', authJwt.verifyToken, ConstructionInfoController.getConstructionInfoById);
    app.post('/construction-info/insertConstructionInfo', authJwt.verifyToken, ConstructionInfoController.insertConstructionInfo);
    app.post('/construction-info/updateConstructionInfoById', authJwt.verifyToken, ConstructionInfoController.updateConstructionInfoById);
    app.post('/construction-info/deleteConstructionInfoById', authJwt.verifyToken, ConstructionInfoController.deleteConstructionInfoById);
    // ... Add more routes as needed
};
