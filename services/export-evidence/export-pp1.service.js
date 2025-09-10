const { ExportPP1Model,
    StudentModel,
    AddressModel,
    ParentModel,
    AttachmentModel, } = require('../../models');
const Task = function (task) {
    this.task = task.task
}

Task.getExportPP1By = (data, connection) => ExportPP1Model.getExportPP1By(data, connection);
Task.getExportPP2By = (data, connection) => ExportPP1Model.getExportPP2By(data, connection);
Task.getCheckYearClassBy = (data, connection) => ExportPP1Model.getCheckYearClassBy(data, connection);
Task.getGradeStudentBy = (data, connection) => ExportPP1Model.getGradeStudentBy(data, connection);
Task.updateExportStudentStatusBy = (data, connection) => ExportPP1Model.updateExportStudentStatusBy(data, connection);
Task.getReadAnalysisAndCharacteristics = (data, connection) => ExportPP1Model.getReadAnalysisAndCharacteristics(data, connection);
Task.getCheckCreditCurriculumby = (data, connection) => ExportPP1Model.getCheckCreditCurriculumby(data, connection);

module.exports = Task;
