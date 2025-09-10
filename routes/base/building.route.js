// routes/base/building.route.js

const { authJwt } = require("../../middlewares");
const { BuildingController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/building/getBuildingBy', authJwt.verifyToken, BuildingController.getBuildingBy);
    app.post('/building/getBuildingById', authJwt.verifyToken, BuildingController.getBuildingById);
    app.post('/building/insertBuilding', authJwt.verifyToken, BuildingController.insertBuilding);
    app.post('/building/updateBuildingById', authJwt.verifyToken, BuildingController.updateBuildingById);
    app.post('/building/deleteBuildingById', authJwt.verifyToken, BuildingController.deleteBuildingById);
    app.post('/building/checkBuilding', authJwt.verifyToken, BuildingController.checkBuilding);
    // ... Add more routes as needed
};
