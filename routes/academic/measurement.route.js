const { authJwt } = require("../../middlewares")

const { MeasurementController } = require('../../controllers')

module.exports = function (app) {

    app.post('/measurement/getMeasurementById',authJwt.verifyToken, MeasurementController.getMeasurementById)
    app.post('/measurement/updateMeasurementById',authJwt.verifyToken, MeasurementController.updateMeasurementById)
    app.post('/measurement/insertMeasurement', authJwt.verifyToken, MeasurementController.insertMeasurement)
    app.post('/measurement/deleteMeasurementById', authJwt.verifyToken, MeasurementController.deleteMeasurementById)
}