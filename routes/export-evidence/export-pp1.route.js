const { authJwt } = require("../../middlewares")

const { ExportPP1Controller } = require('../../controllers')

module.exports = function (app) {

    app.post('/export-pp1/getExportPP1By',authJwt.verifyToken, ExportPP1Controller.getExportPP1By)
    app.post('/export-pp1/getExportPP2By',authJwt.verifyToken, ExportPP1Controller.getExportPP2By)
    app.post('/export-pp1/getCheckYearClassBy',authJwt.verifyToken, ExportPP1Controller.getCheckYearClassBy)
    app.post('/export-pp1/getGradeStudentBy',authJwt.verifyToken, ExportPP1Controller.getGradeStudentBy)
    app.post('/export-pp1/updateExportStudentStatusBy',authJwt.verifyToken, ExportPP1Controller.updateExportStudentStatusBy)
    app.post('/export-pp1/getReadAnalysisAndCharacteristics',authJwt.verifyToken, ExportPP1Controller.getReadAnalysisAndCharacteristics)
    app.post('/export-pp1/getCheckCreditCurriculumby',authJwt.verifyToken, ExportPP1Controller.getCheckCreditCurriculumby)
}
