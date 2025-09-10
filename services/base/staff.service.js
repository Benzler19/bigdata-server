const APP_CONFIG = require("../../configs/app")
const jwt = require("jsonwebtoken")
const {
  StaffModel,
  AttachmentModel,
  RegaliaModel,
  ParentModel,
} = require("../../models")
const { v4: uuidv4 } = require("uuid")
const Task = function (staff) {
  this.staff = staff.staff
}

Task.getStaffBy = (data, connection) => StaffModel.getStaffBy(data, connection)
Task.getNumberStaffBy = (data, connection) => StaffModel.getNumberStaffBy(data, connection)
Task.getStaffById = (data, connection) =>
  StaffModel.getStaffById(data, connection)
Task.updateStaffById = (data, connection) =>
  StaffModel.updateStaffById(data, connection)
Task.updateStaffById = async (data, connection) => {
  await AttachmentModel.updateAttachmentById(data, connection)
  await StaffModel.updateStaffById(data, connection)
}
Task.insertStaff = async (data, connection) => {
  const staffInst = await StaffModel.insertStaff(data, connection)
  data.ref_id = staffInst.data.insertId
  await AttachmentModel.insertAttachment(data, connection)
}
Task.deleteStaffById = (data, connection) =>
  StaffModel.deleteStaffById(data, connection)

  Task.insertUploadStaff = (data, connection) =>
  StaffModel.insertUploadStaff(data, connection)

Task.insertStaffRegalia = async (data, connection) => {
  try {
    data.parent_table_uuid = uuidv4()
    const parentObject = {
      parent_code: data.parent_code,
      parent_title_table_uuid: data.parent_title_table_uuid,
      first_name: data.first_name_parent,
      last_name: data.last_name_parent,
      parent_type: data.parent_type,
      birthday: data.birthday_parent,
      phone_number: data.phone_number_parent,
      email: data.email_parent,
      line_id: data.line_id,
      job: data.job,
      income: data.income,
      religion: data.religion_parent,

      entitled_tuition_fee: data.entitled_tuition_fee,
      treatment_entitled_fee: data.treatment_entitled_fee,
      office: data.office,
      office_phone_number: data.office_phone_number,
      parent_related: data.parent_related,
      school_table_uuid: data.school_table_uuid,
      ref_uuid: data.staff_table_uuid,
      create_by: data.create_by,
    }
    const parrentInst = await ParentModel.insertParent(parentObject, connection)
    data.parent_table_uuid = parrentInst.data.insertId
    const staffInst = await StaffModel.insertStaff(data, connection)
    data.ref_id = staffInst.data.insertId
    data.staff_table_uuid = staffInst.data.insertId
    await AttachmentModel.insertAttachment(data, connection)

    await RegaliaModel.insertRegalia(data, connection)
  } catch (error) {
    throw error
  }
}

Task.updateStaffRegaliaById = async (data, connection) => {
  try {
    const parentObject = {
      title_table_uuid: data.parent_title_table_uuid,
      first_name: data.first_name_parent,
      last_name: data.last_name_parent,
      parent_code: data.parent_code,
      birthday: data.birthday_parent,
      phone_number: data.phone_number_parent,
      email: data.email_parent,
      line_id: data.line_id,
      office: data.office,
      office_phone_number: data.office_phone_number,
      parent_type: data.parent_type,
      parent_related: data.parent_related,
      school_table_uuid: data.school_table_uuid,
      ref_uuid: data.staff_table_uuid,
      income: data.income,
      religion: data.religion_parent,
      update_by: data.create_by,
      parent_table_uuid: data.parent_table_uuid,
    }
    await ParentModel.updateParentStaffById(parentObject, connection)
    await AttachmentModel.updateAttachmentById(data, connection)
    await StaffModel.updateStaffById(data, connection)
    const deleteRegaliaObject = {
      staff_table_uuid: data.staff_table_uuid,
    }
    await RegaliaModel.deleteRegaliaById(deleteRegaliaObject, connection)

    const regaliaObject = {
      staff_table_uuid: data.staff_table_uuid,
      inputFields: data.inputFields,
      create_by: data.update_by,
    }
    await RegaliaModel.insertRegalia(regaliaObject, connection)
  } catch (error) {
    throw error
  }
}

module.exports = Task
