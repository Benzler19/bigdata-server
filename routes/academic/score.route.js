const { authJwt } = require("../../middlewares")

const { ScoreController } = require('../../controllers')

module.exports = function (app) {

    app.post('/score/getScoreById',authJwt.verifyToken, ScoreController.getScoreById)
    app.post('/score/updateScoreById',authJwt.verifyToken, ScoreController.updateScoreById)
    app.post('/score/insertScore', authJwt.verifyToken, ScoreController.insertScore)
    app.post('/score/deleteScoreById', authJwt.verifyToken, ScoreController.deleteScoreById)

    //activity
    app.post('/score/getScoreActivityBy',authJwt.verifyToken, ScoreController.getScoreActivityBy)
    app.post('/score/insertScoreActivity', authJwt.verifyToken, ScoreController.insertScoreActivity)
    app.post('/score/updateScoreActivityById',authJwt.verifyToken, ScoreController.updateScoreActivityById)
}