const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")

Task.getParentBy = function getAssetBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_data = ""
    var str_parent = ""
    if (data.parent_table_uuid) {
      str_data = `AND tb1.parent_table_uuid = "${data.parent_table_uuid}"`
    }
    if (data.ref_uuid){
      str_parent = `AND tb1.ref_uuid = "${data.ref_uuid}"`
    }
    let sql =
      `
            SELECT 
            tb1.*,
            tb2.title
            FROM ${db["base"]}.tb_parent AS tb1 
            LEFT JOIN ${db["base"]}.tb_title AS tb2 ON tb1.title_table_uuid = tb2.title_table_uuid

            where 1 ` +
      str_data +
      `` +
      str_parent +
      `
        `
    connection.query(sql, (err, res_check) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res_check, require: true })
      }
    })
  })
}

Task.getParentCheckId = function getAssetBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
            SELECT * 
            FROM ${db["base"]}.tb_parent AS tb
            WHERE first_name = ${connection.escape(data.first_name)}
            AND last_name = ${connection.escape(data.last_name)}
            AND phone_number = ${
              data.phone_number !== "" || data.phone_number === undefined
                ? data.phone_number
                : 1
            }
            LIMIT 1
        `
    connection.query(sql, (err, res_check) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res_check, require: true })
      }
    })
  })
}

Task.insertParent = function (data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ""
    let parent_table_uuid = ""
    if (Array.isArray(data.parents)) {
      data.parents?.map((item, index) => {
        parent_table_uuid = uuidv4()
        sql += `
  
                INSERT INTO ${db["base"]}.tb_parent 
                    (
                        parent_table_uuid, title_table_uuid, first_name, last_name, parent_code,
                        birthday, phone_number, email, line_id, office,
                        office_phone_number, parent_type, parent_related, is_active, create_date,
                        create_by, user_id,ref_uuid,religion,income,entitled_tuition_fee,treatment_entitled_fee,school_table_uuid,
                        header,job
                    )
             VALUES (
               ${connection.escape(
                 index == 2 ? data.ref_uuid : parent_table_uuid
               )}, 
               ${connection.escape(item.parent_title_table_uuid)},
               ${connection.escape(item.first_name)},
               ${connection.escape(item.last_name)},
               ${connection.escape(item.parent_code)},
               ${connection.escape(item.birthday)},
               ${connection.escape(item.phone_number)},
               ${connection.escape(item.email)},
               ${connection.escape(item.line_id)},
               ${connection.escape(item.office)},
               ${connection.escape(item.office_phone_number)},
               ${connection.escape(item.parent_type)},
               ${connection.escape(item.parent_related)},
               true,
               now(),
               ${connection.escape(data.create_by)},
               ${connection.escape(data.user_id)},
               ${connection.escape(data.ref_uuid)},
               ${connection.escape(item.religion)},
               ${connection.escape(item.income)},
               ${connection.escape(item.entitled_tuition_fee)},
               ${connection.escape(item.treatment_entitled_fee)},
               ${connection.escape(data.school_table_uuid)},
               ${connection.escape(item.header)},
               ${connection.escape(item.job)}
               )
               ;
               `
      })
    } else {
      parent_table_uuid = uuidv4()
      sql += `
                   
                    INSERT INTO ${db["base"]}.tb_parent 
                        (
                            parent_table_uuid, title_table_uuid, first_name, last_name, parent_code,
                            birthday, phone_number, email, line_id, office,
                            office_phone_number, parent_type, parent_related, is_active, create_date,
                            create_by, user_id,ref_uuid,religion,income,entitled_tuition_fee,treatment_entitled_fee,school_table_uuid,
                            header,job
                        )
                 VALUES (
                   ${connection.escape(parent_table_uuid)}, 
                   ${connection.escape(data.parent_title_table_uuid)},
                   ${connection.escape(data.first_name)},
                   ${connection.escape(data.last_name)},
                   ${connection.escape(data.parent_code)},
                   ${connection.escape(data.birthday)},
                   ${connection.escape(data.phone_number)},
                   ${connection.escape(data.email)},
                   ${connection.escape(data.line_id)},
                   ${connection.escape(data.office)},
                   ${connection.escape(data.office_phone_number)},
                   ${connection.escape(data.parent_type)},
                   ${connection.escape(data.parent_related)},
                   true,
                   now(),
                   ${connection.escape(data.create_by)},
                   ${connection.escape(data.user_id)},
                   ${connection.escape(data.ref_uuid)},
                   ${connection.escape(data.religion)},
                   ${connection.escape(data.income)},
                   ${connection.escape(data.entitled_tuition_fee)},
                   ${connection.escape(data.treatment_entitled_fee)},
                   ${connection.escape(data.school_table_uuid)},
                   ${connection.escape(data.header)},
                   ${connection.escape(data.job)}
                   )
                   ;
                   `
    }

    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: parent_table_uuid }, require: true })
      }
    })
  })
}

Task.getParentById = function (data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_parent 
        WHERE ref_uuid = ${connection.escape(data)}
        ORDER BY header ASC`
    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}
Task.updateParentById = function (data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ""
    if (Array.isArray(data.parents) && data.parents.length > 0) {
      // Handle the array part (multiple updates)
      data.parents.forEach((item) => {
        sql += `
          UPDATE ${db["base"]}.tb_parent 
          SET 
            title_table_uuid = ${connection.escape(
              item.parent_title_table_uuid
            )},
            first_name = ${connection.escape(item.first_name)},
            last_name = ${connection.escape(item.last_name)},
            parent_code = ${connection.escape(item.parent_code)},
            birthday = ${connection.escape(item.birthday)},
            phone_number = ${connection.escape(item.phone_number)},
            email = ${connection.escape(item.email)},
            line_id = ${connection.escape(item.line_id)},
            office = ${connection.escape(item.office)},
            office_phone_number = ${connection.escape(
              item.office_phone_number
            )},
            parent_type = ${connection.escape(item.parent_type)},
            parent_related = ${connection.escape(item.parent_related)},
            religion = ${connection.escape(item.religion)},
            income = ${connection.escape(item.income)},
            entitled_tuition_fee = ${connection.escape(
              item.entitled_tuition_fee
            )},
            treatment_entitled_fee = ${connection.escape(
              item.treatment_entitled_fee
            )},
            school_table_uuid = ${connection.escape(item.school_table_uuid)},
            header = ${connection.escape(item.header)},
            job = ${connection.escape(item.job)}
          WHERE
            ref_uuid = ${connection.escape(item.ref_uuid)}
            AND parent_table_uuid = ${connection.escape(
              item.parent_table_uuid
            )};
        `
      })
    }

    if (!Array.isArray(data.parents)) {
      // Handle the normal part (single update)
      sql += `
        UPDATE ${db["base"]}.tb_parent 
        SET 
          title_table_uuid = ${connection.escape(data.parent_title_table_uuid)},
          first_name = ${connection.escape(data.first_name)},
          last_name = ${connection.escape(data.last_name)},
          parent_code = ${connection.escape(data.parent_code)},
          birthday = ${connection.escape(data.birthday)},
          phone_number = ${connection.escape(data.phone_number)},
          email = ${connection.escape(data.email)},
          line_id = ${connection.escape(data.line_id)},
          office = ${connection.escape(data.office)},
          office_phone_number = ${connection.escape(data.office_phone_number)},
          parent_type = ${connection.escape(data.parent_type)},
          parent_related = ${connection.escape(data.parent_related)},
          religion = ${connection.escape(data.religion)},
          income = ${connection.escape(data.income)},
          entitled_tuition_fee = ${connection.escape(
            data.entitled_tuition_fee
          )},
          treatment_entitled_fee = ${connection.escape(
            data.treatment_entitled_fee
          )},
          school_table_uuid = ${connection.escape(data.school_table_uuid)},
          header = ${connection.escape(item.header)}
        WHERE ref_uuid = ${connection.escape(data.ref_uuid)};
      `
    }

    if (!sql) {
      reject({ data: [], require: false, err: "No parent data provided." })
      return
    }

    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { updateStatus: "success" }, require: true })
      }
    })
  })
}

Task.deleteParentById = function deleteParentById(data, connection) {
  return new Promise((resolve, reject) => {
    let str_parent = ""
    let str_ref_uuid = ""
    if (
      data.parent_table_uuid &&
      data.parent_table_uuid != "" &&
      data != undefined &&
      data != "undefined"
    ) {
      str_parent = `AND tb1.parent_table_uuid = ${data.parent_table_uuid}`
    }
    if (
      data.ref_uuid &&
      data.ref_uuid != "" &&
      data != undefined &&
      data != "undefined"
    ) {
      str_ref_uuid = `AND tb1.ref_uuid = ${data.ref_uuid}`
    }
    let sql =
      `
      DELETE FROM ${db["base"]}.tb_parent AS tb1
      WHERE 1
      ` +
      str_parent +
      `
      ` +
      str_ref_uuid +
      `
      `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.updateParentStaffById = function updateParentStaffById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_parent SET 
      title_table_uuid = ${connection.escape(data.title_table_uuid)}, 
      first_name = ${connection.escape(data.first_name)}, 
      last_name = ${connection.escape(data.last_name)}, 
      parent_code = ${connection.escape(data.parent_code)}, 
      birthday = ${connection.escape(data.birthday)}, 
      phone_number = ${connection.escape(data.phone_number)}, 
      email = ${connection.escape(data.email)}, 
      line_id = ${connection.escape(data.line_id)},
      office = ${connection.escape(data.office)}, 
      office_phone_number = ${connection.escape(data.office_phone_number)}, 
      parent_type = ${connection.escape(data.parent_type)}, 
      parent_related = ${connection.escape(data.parent_related)}, 
      school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
      ref_uuid = ${connection.escape(data.ref_uuid)}, 
      income = ${connection.escape(data.income)},
      religion = ${connection.escape(data.religion)},
      update_date = now(),
      update_by = ${connection.escape(data.update_by)}
      WHERE parent_table_uuid = ${connection.escape(data.parent_table_uuid)}
      `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}
module.exports = Task
