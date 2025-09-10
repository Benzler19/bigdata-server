const { authJwt } = require("../../middlewares")

const { MeasurementCentralController } = require('../../controllers')

module.exports = function (app) {

    app.post('/measurement-central/getMeasurementCentralById',authJwt.verifyToken, MeasurementCentralController.getMeasurementCentralById)
    app.post('/measurement-central/updateMeasurementCentralById',authJwt.verifyToken, MeasurementCentralController.updateMeasurementCentralById)
    app.post('/measurement-central/insertMeasurementCentral', authJwt.verifyToken, MeasurementCentralController.insertMeasurementCentral)
    app.post('/measurement-central/deleteMeasurementCentralById', authJwt.verifyToken, MeasurementCentralController.deleteMeasurementCentralById)
}