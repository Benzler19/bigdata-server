// routes/base/org_pos.route.js

const { authJwt } = require("../../middlewares");
const { ParcelController } = require('../../controllers');

module.exports = function (app) {
    app.post('/parcel/getAmountAssetBy',ParcelController.getAmountAssetBy );
    app.post('/parcel/getAssetSchoolById',ParcelController.getAssetSchoolById );
    app.post('/parcel/getAssetSchoolYear',ParcelController.getAssetSchoolYear );
    app.post('/parcel/getAssetSchoolByYear',ParcelController.getAssetSchoolByYear );
    app.post('/parcel/getAsset',ParcelController.getAsset );
};
