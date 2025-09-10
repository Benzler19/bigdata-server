const { authJwt } = require("../../middlewares")

const { ExportPP4Controller } = require('../../controllers')

module.exports = function (app) {

    app.post('/export-pp4/getExportPP4By',authJwt.verifyToken, ExportPP4Controller.getExportPP4By)
}
