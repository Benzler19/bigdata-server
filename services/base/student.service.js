const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { StudentModel, AddressModel, ParentModel, AttachmentModel } = require("../../models");
const { v4: uuidv4 } = require("uuid");

const Task = function (task) {
  this.task = task.task;
};

Task.getStudentBy = (data, connection) => StudentModel.getStudentBy(data, connection);
Task.getNumberStudentBy = (data, connection) => StudentModel.getNumberStudentBy(data, connection);

Task.getStudentById = async (data, connection) => {
  let student = await StudentModel.getStudentById(data, connection);
  let parent = await ParentModel.getParentById(student.data[0].parent_table_uuid, connection);
  let address = await AddressModel.getAddressByRefId(student.data[0].parent_table_uuid, connection);
  student.data[0] = {
    ...student.data[0],
    parent,
    address,
  };
  return student;
};
Task.getStudentByClasroomId = (data, connection) => StudentModel.getStudentByClasroomId(data, connection);
Task.updateStudentById = (data, connection) => StudentModel.updateStudentById(data, connection);
Task.insertStudent = (data, connection) => StudentModel.insertStudent(data, connection);
// Task.insertStudentLEC = (data, connection) =>StudentModel.insertStudentLEC(data, connection)
Task.updateStudentEnd = (data, connection) => StudentModel.updateStudentEnd(data, connection);
Task.deleteStudentById = (data, connection) => StudentModel.deleteStudentById(data, connection);

Task.insertStudentLEC = async (data, connection) => {
  try {
    await StudentModel.insertStudentLEC(data, connection);
  } catch (error) {
    throw error;
  }
};

Task.insertStudentAddress = async (data, connection) => {
  try {
    data.student_table_uuid = uuidv4();
    data.address_table_uuid = uuidv4();
    data.parent_table_uuid = uuidv4();
    const studentObject = {
      student_table_uuid: data.student_table_uuid,
      num: data.num,
      first_name: data.first_name,
      last_name: data.last_name,
      student_code: data.student_code,
      gender: data.gender,
      height: data.height,
      weight: data.weight,
      id_card: data.id_card,
      student_condition: data.student_condition,
      start_date: data.start_date,
      parent_table_uuid: data.parent_table_uuid,
      parent_code: data.parent_code,
      address_table_uuid: data.address_table_uuid,
      phone_number: data.phone_number,
      email: data.email,
      nationality: data.nationality,
      religion: data.religion,
      ethnicity: data.ethnicity,
      birthday: data.birthday,
      student_status: data.student_status,
      year_class_table_uuid: data.year_class_table_uuid,
      learning_sub_group_table_uuid: data.learning_sub_group_table_uuid,
      classroom_table_uuid: data.classroom_table_uuid,
      program: data.program,
      school_table_uuid: data.school_table_uuid,
      create_by: data.create_by,
      user_id: data.user_id,
      finance_status: data.finance_status,
      music: data.music,
      sport: data.sport,
      communicate: data.communicate,
      art: data.art,
      etc: data.etc,
      vision_defectiveness: data.vision_defectiveness,
      heard_defectiveness: data.heard_defectiveness,
      intelligence_defectiveness: data.intelligence_defectiveness,
      physical_defectiveness: data.physical_defectiveness,
      learn_defectiveness: data.learn_defectiveness,
      communicate_defectiveness: data.communicate_defectiveness,
      behavior_defectiveness: data.behavior_defectiveness,
      autism_defectiveness: data.autism_defectiveness,
      duplicate_defectivness: data.duplicate_defectivness,
      file_name: data.file_name,
      file_type: data.file_type,
      scholarship: data.scholarship,
      distance_to_school: data.distance_to_school,
      relationship_parent: data.relationship_parent,
      student_parent_income: data.student_parent_income,
      school_original: data.school_original,
      province_school_original: data.province_school_original,
    };
    await StudentModel.insertStudent(studentObject, connection);
    let attach_object = {
      ref_id: data.student_table_uuid,
      attachments: [...data.attachments],
    };
    await AttachmentModel.insertAttachment(attach_object, connection);

    if (data.parent_table_uuid != "") {
      const addressObject = {
        school_table_uuid: data.school_table_uuid,
        ref_uuid: data.parent_table_uuid,
        addresses: [...data.addresses],
        create_by: data.create_by,
      };
      await AddressModel.insertAddress(addressObject, connection);

      const parentObject = {
        school_table_uuid: data.school_table_uuid,
        ref_uuid: data.parent_table_uuid,
        parents: [...data.parents],
        create_by: data.create_by,
      };
      await ParentModel.insertParent(parentObject, connection);
    }
  } catch (error) {
    throw error;
  }
};

Task.updateStudentAddressById = async (data, connection) => {
  try {
    const studentObject = {
      student_table_uuid: data.student_table_uuid,
      num: data.num,
      first_name: data.first_name,
      last_name: data.last_name,
      student_code: data.student_code,
      gender: data.gender,
      height: data.height,
      weight: data.weight,
      id_card: data.id_card,
      student_condition: data.student_condition,
      start_date: data.start_date,
      parent_table_uuid: data.parent_table_uuid,
      address_table_uuid: data.address_table_uuid,
      phone_number: data.phone_number,
      email: data.email,
      nationality: data.nationality,
      religion: data.religion,
      ethnicity: data.ethnicity,
      birthday: data.birthday,
      student_status: data.student_status,
      year_class_table_uuid: data.year_class_table_uuid,
      learning_sub_group_table_uuid: data.learning_sub_group_table_uuid,
      classroom_table_uuid: data.classroom_table_uuid,
      program: data.program,
      school_table_uuid: data.school_table_uuid,
      update_by: data.update_by,
      user_id: data.user_id,
      finance_status: data.finance_status,
      music: data.music,
      sport: data.sport,
      communicate: data.communicate,
      art: data.art,
      etc: data.etc,
      vision_defectiveness: data.vision_defectiveness,
      heard_defectiveness: data.heard_defectiveness,
      intelligence_defectiveness: data.intelligence_defectiveness,
      physical_defectiveness: data.physical_defectiveness,
      learn_defectiveness: data.learn_defectiveness,
      communicate_defectiveness: data.communicate_defectiveness,
      behavior_defectiveness: data.behavior_defectiveness,
      autism_defectiveness: data.autism_defectiveness,
      duplicate_defectivness: data.duplicate_defectivness,
      co_education_table_uuid: data.co_education_table_uuid,
      talent_table_uuid: data.talent_table_uuid,
      file_name: data.file_name,
      file_type: data.file_type,
      scholarship: data.scholarship,
      distance_to_school: data.distance_to_school,
      relationship_parent: data.relationship_parent,
      student_parent_income: data.student_parent_income,
      school_original: data.school_original,
      province_school_original: data.province_school_original,
    };
    const update_student = await StudentModel.updateStudentById(studentObject, connection);
    let attach_object = {
      ref_id: data.student_table_uuid,
      base64: data.base64,
    };
    await AttachmentModel.updateAttachmentById(attach_object, connection);

    const addressObject = {
      addresses: [...data.address],
      update_by: data.update_by,
    };
    await AddressModel.updateAddressById(addressObject, connection);

    const parentObject = {
      ref_uuid: data.parent_table_uuid,
      parents: [...data.parents],
      update_by: data.update_by,
    };
    await ParentModel.updateParentById(parentObject, connection);
  } catch (error) {
    throw error;
  }
};

module.exports = Task;
