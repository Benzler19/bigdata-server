// routes/base/Asset.route.js

const { authJwt } = require("../../middlewares");
const { AssetController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/asset/getAssetBy', authJwt.verifyToken, AssetController.getAssetBy);
    app.post('/asset/getAssetById', authJwt.verifyToken, AssetController.getAssetById);
    app.post('/asset/insertAsset', authJwt.verifyToken, AssetController.insertAsset);
    app.post('/asset/updateAssetById', authJwt.verifyToken, AssetController.updateAssetById);
    app.post('/asset/deleteAssetById', authJwt.verifyToken, AssetController.deleteAssetById);
    // ... Add more routes as needed
};
