const { authJwt } = require("../../middlewares")

const { ExportPP8Controller } = require('../../controllers')

module.exports = function (app) {

    app.post('/export-pp8/getExportPP8By',authJwt.verifyToken, ExportPP8Controller.getExportPP8By)
}
