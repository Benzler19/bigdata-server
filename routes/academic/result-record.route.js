const { authJwt } = require("../../middlewares")

const { ResultRecordController } = require('../../controllers')

module.exports = function (app) {

    app.post('/result-record/getResultRecordById',authJwt.verifyToken, ResultRecordController.getResultRecordById)
    app.post('/result-record/updateResultRecordById',authJwt.verifyToken, ResultRecordController.updateResultRecordById)
    app.post('/result-record/insertResultRecord', authJwt.verifyToken, ResultRecordController.insertResultRecord)
}