const { authJwt } = require("../../middlewares")

const { ExportPP5Controller } = require('../../controllers')

module.exports = function (app) {

    app.post('/export-pp5/getExportPP5By',authJwt.verifyToken, ExportPP5Controller.getExportPP5By)
    app.post('/export-pp5/getCheckTimeSubjectPP5By',authJwt.verifyToken, ExportPP5Controller.getCheckTimeSubjectPP5By)
    app.post('/export-pp5/getCheckTimeSummaryPP5By',authJwt.verifyToken, ExportPP5Controller.getCheckTimeSummaryPP5By)
}
