const { authJwt } = require("../../middlewares")

const { ExportPP9Controller } = require('../../controllers')

module.exports = function (app) {

    app.post('/export-pp9/getExportPP9By',authJwt.verifyToken, ExportPP9Controller.getExportPP9By)
}
