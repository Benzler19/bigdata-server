const { authJwt } = require("../../middlewares")

const { ExportPP3Controller } = require('../../controllers')

module.exports = function (app) {

    app.post('/export-pp3/getExportPP3By',authJwt.verifyToken, ExportPP3Controller.getExportPP3By)
    app.post('/export-pp3/updateExportPP3StudentStatusBy',authJwt.verifyToken, ExportPP3Controller.updateExportPP3StudentStatusBy)
}
