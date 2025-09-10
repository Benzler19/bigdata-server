const { authJwt } = require("../../middlewares")

const { ExportPP6Controller } = require('../../controllers')

module.exports = function (app) {

    app.post('/export-pp6/getExportPP6By',authJwt.verifyToken, ExportPP6Controller.getExportPP6By)
    app.post('/export-pp6/getExportPP6SubjectBy',authJwt.verifyToken, ExportPP6Controller.getExportPP6SubjectBy)
    app.post('/export-pp6/getExportPP6ClassRoomSubjectBy',authJwt.verifyToken, ExportPP6Controller.getExportPP6ClassRoomSubjectBy)
    app.post('/export-pp6/getExportPP6PeriodType2',authJwt.verifyToken, ExportPP6Controller.getExportPP6PeriodType2)
}
