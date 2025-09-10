// services/base/school.service.js
const { SchoolModel, AddressModel, AttachmentModel, SubDirectorModel } = require("../../models");
const { v4: uuidv4 } = require("uuid");

const Task = function (task) {
  this.task = task.task;
};

Task.getSchoolBy = async (data, connection) => {
  const school = await SchoolModel.getSchoolBy(data, connection);
  if (data.report_case === 1) {
    const report_school = await SchoolModel.getReportSchoolBy(data, connection);
    school.data = school.data.map((item) => ({
      ...item,
      ...report_school.data,
    }));
  }
  return school;
};
Task.getOnlySchoolBy = async (data, connection) => {
  try {
    const number_school = await SchoolModel.getNumberSchoolBy(data, connection);
    const school = await SchoolModel.getOnlySchoolBy(data, connection);

    const groupedSchools = (school?.data || []).reduce((acc, item) => {
      const group = item.school_group_name || "ไม่ระบุ";
      if (!acc[group]) {
        acc[group] = [];
      }
      acc[group].push(item);
      return acc;
    }, {});

    Object.keys(groupedSchools).forEach((group) => {
      groupedSchools[group].sort((a, b) => {
        const noA = Number(a.school_no) || 0;
        const noB = Number(b.school_no) || 0;
        return noA - noB;
      });
    });
    return {
      require: true,
      number_school: number_school?.data?.[0]?.number_school || 0,
      school: groupedSchools,
    };
  } catch (error) {
    throw error;
  }
};
Task.getSchoolCheckBy = (data, connection) => SchoolModel.getSchoolCheckBy(data, connection);
Task.getSchoolById = async (data, connection) => {
  let school = await SchoolModel.getSchoolById(data, connection);
  if (data.report_case === 1) {
    const report_school = await SchoolModel.getReportSchoolById(data, connection);
    school.data = school.data.map((item) => ({
      ...item,
      ...report_school.data,
    }));
  }
  return school;
};
Task.getSchoolWuthGroupById = (data, connection) => SchoolModel.getSchoolWuthGroupById(data, connection);
Task.insertSchool = async (data, connection) => {
  const schoolInst = await SchoolModel.insertSchool(data, connection);
  data.ref_id = schoolInst.data.insertId;
  await AttachmentModel.insertAttachment(data, connection);
};
Task.updateSchoolById = (data, connection) => SchoolModel.updateSchoolById(data, connection);
Task.getAddeersById = (data, connection) => SchoolModel.getAddeersById(data, connection);

Task.deleteSchoolById = async (data, connection) => {
  try {
    let schoolData = await SchoolModel.getSchoolById(data, connection);

    const deleteAddress = {
      address_table_uuid: schoolData.data[0].address_table_uuid,
    };
    await AddressModel.deleteAddressById(deleteAddress, connection);

    const deleteAttachment = {
      ref_id: schoolData.data[0].school_table_uuid,
    };
    await AttachmentModel.deleteAttachmentById(deleteAttachment, connection);

    const deleteSchool = {
      school_table_uuid: schoolData.data[0].school_table_uuid,
    };
    await SchoolModel.deleteSchoolById(deleteSchool, connection);
  } catch (error) {
    throw error;
  }
};

Task.insertSchoolAddress = async (data, connection) => {
  try {
    data.school_table_uuid = uuidv4();
    data.address_table_uuid = uuidv4();
    data.ref_id = data.school_table_uuid;
    await AttachmentModel.insertAttachment(data, connection);
    const schoolObject = {
      school_table_uuid: data.school_table_uuid,
      school_name: data.school_name,
      area: data.area,
      address_table_uuid: data.address_table_uuid,
      school_group_table_uuid: data.school_group_table_uuid,
      phone_number: data.phone_number,
      fax_number: data.fax_number,
      email: data.email,
      website: data.website,
      director: data.director,
      create_by: data.create_by,
      facebook: data.facebook,
      line_oa: data.line_oa,
      latitude: data.latitude,
      longitude: data.longitude,
      school_code: data.school_code,
    };
    const add_school = await SchoolModel.insertSchool(schoolObject, connection);

    const addressObject = {
      address_table_uuid: data.address_table_uuid,
      province_table_uuid: data.province_table_uuid,
      distrist_table_uuid: data.distrist_table_uuid,
      sub_district_table_uuid: data.sub_district_table_uuid,
      address_description: data.address_description,
      create_by: data.create_by,
    };
    const add_address = await AddressModel.insertAddress(addressObject, connection);

    const subdirectorObject = {
      school_table_uuid: data.school_table_uuid,
      inputFields: data.inputFields,
      create_by: data.create_by,
    };
    const add_sub_director = await SubDirectorModel.insertSubDirector(subdirectorObject, connection);
  } catch (error) {
    throw error;
  }
};

Task.updateSchoolAddressById = async (data, connection) => {
  try {
    await AttachmentModel.updateAttachmentById(data, connection);

    const schoolObject = {
      school_table_uuid: data.school_table_uuid,
      school_name: data.school_name,
      area: data.area,
      address_table_uuid: data.address_table_uuid,
      school_group_table_uuid: data.school_group_table_uuid,
      phone_number: data.phone_number,
      fax_number: data.fax_number,
      email: data.email,
      website: data.website,
      director: data.director,
      create_by: data.create_by,
      facebook: data.facebook,
      line_oa: data.line_oa,
      latitude: data.latitude,
      longitude: data.longitude,
      update_by: data.update_by,
      school_code: data.school_code,
    };
    const add_school = await SchoolModel.updateSchoolById(schoolObject, connection);

    const addressObject = {
      address_table_uuid: data.address_table_uuid,
      province_table_uuid: data.province_table_uuid,
      distrist_table_uuid: data.distrist_table_uuid,
      sub_district_table_uuid: data.sub_district_table_uuid,
      address_description: data.address_description,
      update_by: data.update_by,
    };
    const add_address = await AddressModel.updateAddressById(addressObject, connection);

    // const deleteSubdirectorObject = {
    //   school_table_uuid: data.school_table_uuid,
    // }
    // const delete_sub_director = await SubDirectorModel.deleteSubDirectorById(deleteSubdirectorObject, connection)

    // const subdirectorObject = {
    //   school_table_uuid: data.school_table_uuid,
    //   inputFields: data.inputFields,
    //   create_by: data.update_by,
    // }
    // const add_sub_director = await SubDirectorModel.insertSubDirector(subdirectorObject, connection)
  } catch (error) {
    throw error;
  }
};

module.exports = Task;
