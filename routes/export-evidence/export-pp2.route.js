const { authJwt } = require("../../middlewares")

const { ExportPP2Controller } = require('../../controllers')

module.exports = function (app) {

    app.post('/export-pp2/getExportPP2By',authJwt.verifyToken, ExportPP2Controller.getExportPP2By)
}
