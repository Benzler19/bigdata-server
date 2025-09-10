// services/base/curriculum.service.js
const { CurriculumModel, SubjectTransModel } = require("../../models")
const { v4: uuidv4 } = require('uuid');

const Task = function (task) {
    this.task = task.task;
};

Task.getCurriculumBy = (data, connection) => CurriculumModel.getCurriculumBy(data, connection);
Task.getCurriculumById = (data, connection) => CurriculumModel.getCurriculumById(data, connection);
Task.getCurriculumByYearClassID = (data, connection) => CurriculumModel.getCurriculumByYearClassID(data, connection);
Task.insertCurriculum = (data, connection) => CurriculumModel.insertCurriculum(data, connection);
Task.updateCurriculumById = (data, connection) => CurriculumModel.updateCurriculumById(data, connection);
Task.deleteCurriculumById = (data, connection) => CurriculumModel.deleteCurriculumById(data, connection);

Task.insertCurriculumSchoolBudget = async (data, connection) => {

    try {
      data.curriculum_table_uuid = uuidv4()
      const curriculumObject = {
        curriculum_table_uuid: data.curriculum_table_uuid,
        curriculum_name: data.curriculum_name,
        program: data.program,
        school_table_uuid: data.school_table_uuid,
        curriculum_year: data.curriculum_year,
        year_class_table_uuid: data.year_class_table_uuid,
        term: data.term,
        create_by: data.create_by,
      };
      const add_curriculum = await CurriculumModel.insertCurriculum(curriculumObject, connection);
  
    const subjectTransObject = {
        target: data.target,
        curriculum_table_uuid: data.curriculum_table_uuid,
        create_by: data.create_by,
      };
      const add_subject_trans = await SubjectTransModel.insertSubjectTrans(subjectTransObject, connection);
    
    } catch (error) {
      throw error;
    }
  }

  Task.deleteCurriculumSchoolBudgetById = async (data, connection) => {

    try {
      const curriculumObject = {
        curriculum_table_uuid: data.curriculum_table_uuid,
      };
      const delete_curriculum = await CurriculumModel.deleteCurriculumById(curriculumObject, connection);
  
      const subjectTransObject = {
        curriculum_table_uuid: data.curriculum_table_uuid,
      };
      const delete_subject_trans = await SubjectTransModel.deleteSubjectTransById(subjectTransObject, connection);
    
    } catch (error) {
      throw error;
    }
  }

Task.updateCurriculumSchoolBudgetById = async (data, connection) => {

  try {
    const curriculumObject = {
      curriculum_table_uuid: data.curriculum_table_uuid,
      curriculum_name: data.curriculum_name,
      program: data.program,
      school_table_uuid: data.school_table_uuid,
      curriculum_year: data.curriculum_year,
      year_class_table_uuid: data.year_class_table_uuid,
      term: data.term,
      update_by: data.create_by,
    };
    const subjectTransObject = {
      target: data.target,
      curriculum_table_uuid: data.curriculum_table_uuid,
      update_by: data.update_by,
    };
  
    const deleteSubjectTransObject = {
      deleteSource: data.deleteSource,
      curriculum_table_uuid: data.curriculum_table_uuid,
    };
    const delete_subject_trans = await SubjectTransModel.deleteAllSubjectTransById(deleteSubjectTransObject, connection);
    const update_curriculum = await CurriculumModel.updateCurriculumById(curriculumObject, connection);
    const update_subject_trans = await SubjectTransModel.updateSubjectTransById(subjectTransObject, connection);

  } catch (error) {
    throw error;
  }
}

module.exports = Task;
