const { authJwt } = require("../../middlewares")

const { ExportPP7Controller } = require('../../controllers')

module.exports = function (app) {

    app.post('/export-pp7/getExportPP7By',authJwt.verifyToken, ExportPP7Controller.getExportPP7By)
    app.post('/export-pp7/getGradeStudentPP7By',authJwt.verifyToken, ExportPP7Controller.getGradeStudentPP7By)
}
