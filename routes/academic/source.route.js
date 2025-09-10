const { authJwt } = require("../../middlewares")

const { SourceController } = require('../../controllers')

module.exports = function (app) {

    app.post('/source/getSourceById',authJwt.verifyToken, SourceController.getSourceById)
    app.post('/source/updateSourceById',authJwt.verifyToken, SourceController.updateSourceById)
    app.post('/source/insertSource', authJwt.verifyToken, SourceController.insertSource)
    app.post('/source/deleteSourceById', authJwt.verifyToken, SourceController.deleteSourceById)
}