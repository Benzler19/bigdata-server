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

Task.getSchoolBy = function getSchoolBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {        
    var str_school_group = ""
    if(data.school_group_table_uuid){
        str_school_group = `AND tb1.school_group_table_uuid = (${connection.escape(data.school_group_table_uuid)})`
    }
        let sql = `
                SELECT 
                tb1.*, 
                tb2.address_description, tb2.province_table_uuid, tb2.distrist_table_uuid, 
                tb2.sub_district_table_uuid,
                tb3.name_th AS provinces_name,
                tb4.name_th AS amphures_name,
                tb5.name_th AS tambons_name, tb5.zip_code,
                tb6.school_group_name
                FROM ${db["base"]}.tb_school AS tb1
                LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
                LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
                LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
                LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
                LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
                WHERE 1
                `+ str_school_group + `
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

Task.getSchoolById = function getSchoolById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
                SELECT 
                tb1.*, 
                tb2.address_description, tb2.province_table_uuid, tb2.distrist_table_uuid, 
                tb2.sub_district_table_uuid,
                tb3.name_th AS provinces_name,
                tb4.name_th AS amphures_name,
                tb5.name_th AS tambons_name, tb5.zip_code,
                tb6.school_group_name
                FROM ${db["base"]}.tb_school AS tb1
                LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
                LEFT JOIN ${db["base"]}.tb_provinces AS tb3 ON tb2.province_table_uuid = tb3.id
                LEFT JOIN ${db["base"]}.tb_amphures AS tb4 ON tb2.distrist_table_uuid = tb4.id
                LEFT JOIN ${db["base"]}.tb_tambons AS tb5 ON tb2.sub_district_table_uuid = tb5.id
                LEFT JOIN ${db["base"]}.tb_school_group AS tb6 ON tb1.school_group_table_uuid = tb6.school_group_table_uuid
                WHERE tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}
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

Task.getAddeersById = function getSchoolById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT ${db["base"]}.ta.zip_code ,${db["base"]}.ta.name_th as tname,${db["base"]}.am.name_th as aname,
        ${db["base"]}.pr.name_th as pname, ${db["base"]}.pr.id as idpr,${db["base"]}.am.id as idam,${db["base"]}.ta.id as idta FROM ${db["base"]}.tb_school as sc inner join ${db["base"]}.tb_tambons as ta on 
        (${db["base"]}.sc.address_table_uuid = ${db["base"]}.ta.id) inner join  ${db["base"]}.tb_amphures as am 
        on(${db["base"]}.ta.amphure_id =  ${db["base"]}.am.id)  inner join  ${db["base"]}.tb_provinces as pr 
        on( ${db["base"]}.am.province_id = ${db["base"]}.pr.id) where school_table_uuid = ${connection.escape(data.school_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertSchool = function insertSchool(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        INSERT INTO ${db["base"]}.tb_school 
        (
            school_table_uuid, school_name, address_table_uuid, school_group_table_uuid, phone_number, 
            fax_number ,email, website, director, facebook, 
            line_oa, is_active, create_date, create_by
        ) VALUES (
            ${connection.escape(data.school_table_uuid)}, 
            ${connection.escape(data.school_name)},
            ${connection.escape(data.address_table_uuid)},
            ${connection.escape(data.school_group_table_uuid)},
            ${connection.escape(data.phone_number)},
            ${connection.escape(data.fax_number)},
            ${connection.escape(data.email)},
            ${connection.escape(data.website)},
            ${connection.escape(data.director)},
            ${connection.escape(data.facebook)},
            ${connection.escape(data.line_oa)},
            true, 
            now(),  
            ${connection.escape(data.create_by)})
            `;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: res.insertId }, require: true });
            }
        });
    });
};

Task.updateSchoolById = function updateSchoolById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            UPDATE ${db["base"]}.tb_school SET 
            school_name = ${connection.escape(data.school_name)}, 
            address_table_uuid = ${connection.escape(data.address_table_uuid)}, 
            school_group_table_uuid = ${connection.escape(data.school_group_table_uuid)}, 
            phone_number = ${connection.escape(data.phone_number)}, 
            fax_number = ${connection.escape(data.fax_number)}, 
            email = ${connection.escape(data.email)}, 
            website = ${connection.escape(data.website)}, 
            director = ${connection.escape(data.director)}, 
            facebook = ${connection.escape(data.facebook)}, 
            line_oa = ${connection.escape(data.line_oa)}, 
            update_date = now(), 
            update_by = ${connection.escape(data.update_by)}
            WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}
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


Task.deleteSchoolById = function deleteSchoolById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_school WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}`;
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

