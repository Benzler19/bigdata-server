const { authJwt } = require("../../middlewares")

const { ParentController } = require('../../controllers')

module.exports = function (app) {

    app.post('/parent/getParentBy',  ParentController.getParentBy)
    app.post('/parent/getParentCheckId',  ParentController.getParentCheckId)
    app.post('/parent/getParentById', authJwt.verifyToken, ParentController.getParentById)
    app.post('/parent/updateParentById', authJwt.verifyToken, ParentController.updateParentById)
    app.post('/parent/insertParent', authJwt.verifyToken, ParentController.insertParent)
    app.post('/parent/deleteParentById', authJwt.verifyToken, ParentController.deleteParentById)
}
