// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getReportInsuranceBy = function getReportInsuranceBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_data = ""
        var str_school_group = ""
        var str_school_table = ""
        if(data.parcelObject){
            if (data.parcelObject.school_group && data.parcelObject.school_group.length > 0) {
                str_school_group = `AND tb3.school_group_table_uuid IN (${data.parcelObject.school_group
                .map((id) => connection.escape(id))
                .join(", ")})`
            }
      
            if (data.parcelObject.school_table && data.parcelObject.school_table.length > 0) {
              str_school_table = `AND tb1.school_table_uuid IN (${data.parcelObject.school_table
                .map((id) => connection.escape(id))
                .join(", ")})`
            }
          }
          if (data.data && data.data.length > 0) {
            str_data = `AND tb3.school_group_table_uuid IN (${data.data
            .map((id) => connection.escape(id))
            .join(", ")})`
        }
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name,
                tb3.school_group_name
                FROM ${db["base"]}.tb_insurance AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid COLLATE utf8mb4_general_ci
                LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid COLLATE utf8mb4_general_ci
                where tb1.insurance_type = "1"
                `+  
                str_school_group +
                str_school_table +
                str_data
                +`
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
            `;
        
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getReportInsuranceById = function getReportInsuranceById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name,
                tb3.school_group_name
                FROM ${db["base"]}.tb_insurance AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid COLLATE utf8mb4_general_ci
                LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid COLLATE utf8mb4_general_ci
                WHERE insurance_table_uuid = 
                ${connection.escape(data.insurance_table_uuid)}
            `;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertReportInsurance = function insertReportInsurance(data, connection) {
    return new Promise((resolve, reject) => {
        const insurance_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_insurance 
        (
            insurance_table_uuid,
            insurance_name,
            insurance_type,
            file_name,
            file_type,
            file_size,
            file_owner,
            insurance_year,
            status,
            school_table_uuid,
            is_active,
            create_date,
            create_by
        ) 
        VALUES (
            ${connection.escape(insurance_table_uuid)},
            ${connection.escape(data.insurance_name)}, 
            ${connection.escape(data.insurance_type)}, 
            ${connection.escape(data.file_name)}, 
            ${connection.escape(data.file_type)}, 
            ${connection.escape(data.file_size)}, 
            ${connection.escape(data.create_by)}, 
            ${connection.escape(data.insurance_year)}, 
            ${connection.escape(data.status)}, 
            ${connection.escape(data.school_table_uuid)}, 
            true,
            now(),
            ${connection.escape(data.create_by)}
            )`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: res.insertId }, require: true });
            }
        });
    });
};

Task.updateReportInsuranceById = function updateReportInsuranceById(data, connection) {
   
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_insurance SET 
        insurance_name = ${connection.escape(data.insurance_name)}, 
        insurance_type = ${connection.escape(data.insurance_type)}, 
        file_name = ${connection.escape(data.file_name)}, 
        file_type = ${connection.escape(data.file_type)}, 
        file_size = ${connection.escape(data.file_size)}, 
        status = ${connection.escape(data.status)}, 
        file_owner= ${connection.escape(data.update_by)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        insurance_year = ${connection.escape(data.insurance_year)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE insurance_table_uuid = ${connection.escape(data.insurance_table_uuid)}
        `;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};


Task.deleteReportInsuranceById = function deleteReportInsuranceById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_insurance WHERE insurance_table_uuid = ${connection.escape(data.insurance_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};


Task.getReportInsuranceAllBy = function getReportInsuranceAllBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_data = ""
        var str_school_group = ""
        var str_school_table = ""
        if(data.parcelObject){
            if (data.parcelObject.school_group && data.parcelObject.school_group.length > 0) {
                str_school_group = `AND tb3.school_group_table_uuid IN (${data.parcelObject.school_group
                .map((id) => connection.escape(id))
                .join(", ")})`
            }
      
            if (data.parcelObject.school_table && data.parcelObject.school_table.length > 0) {
              str_school_table = `AND tb1.school_table_uuid IN (${data.parcelObject.school_table
                .map((id) => connection.escape(id))
                .join(", ")})`
            }
          }
          if (data.data && data.data.length > 0) {
            str_data = `AND tb3.school_group_table_uuid IN (${data.data
            .map((id) => connection.escape(id))
            .join(", ")})`
        }
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name,
                tb3.school_group_name
                FROM ${db["base"]}.tb_insurance AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid COLLATE utf8mb4_general_ci
                LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid COLLATE utf8mb4_general_ci
                where 1
                `+  
                str_school_group +
                str_school_table +
                str_data
                +`
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
            `;
        
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

module.exports = Task;

