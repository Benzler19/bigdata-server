const { authJwt } = require("../../middlewares")

const { AttachmentController } = require('../../controllers')

module.exports = function (app) {

    app.post('/attachment/getAttachmentById',authJwt.verifyToken, AttachmentController.getAttachmentById)
    app.post('/attachment/updateAttachmentById',authJwt.verifyToken, AttachmentController.updateAttachmentById)
    app.post('/attachment/insertAttachment', authJwt.verifyToken, AttachmentController.insertAttachment)
    app.post('/attachment/deleteAttachmentById', authJwt.verifyToken, AttachmentController.deleteAttachmentById)
}