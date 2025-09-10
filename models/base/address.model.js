// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};

Task.getAddressBy = function getAddressBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${db["base"]}.tb_address AS tb`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getAddressById = function getAddressById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${
      db["base"]
    }.tb_address AS tb WHERE address_table_uuid = 
        ${connection.escape(data.address_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};
Task.getAddressByRefId = function getAddressByRefId(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${
      db["base"]
    }.tb_address AS tb1
    WHERE ref_uuid = ${connection.escape(data)}
    ORDER BY tb1.ref_type ASC;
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

Task.insertAddress = function insertAddress(data, connection) {
  return new Promise((resolve, reject) => {
    if (data.address_table_uuid != "" && (data.addresses == '' || data.addresses == null) ) {
      let sql_school = `
          INSERT INTO ${db["base"]}.tb_address 
          (address_table_uuid, header, house_no, village_no, road, province_table_uuid, distrist_table_uuid, 
              sub_district_table_uuid, address_description, ref_uuid, is_active, 
              create_date, create_by) 
          VALUES (
              ${connection.escape(data.address_table_uuid)},
              ${connection.escape(data.header)}, 
              ${connection.escape(data.house_no)}, 
              ${connection.escape(data.village_no)}, 
              ${connection.escape(data.road)},
              ${connection.escape(data.province_table_uuid)}, 
              ${connection.escape(data.distrist_table_uuid)}, 
              ${connection.escape(data.sub_district_table_uuid)},
              ${connection.escape(data.address_description)},
              ${connection.escape(data.ref_uuid)}, 
              true,
              now(),
              ${connection.escape(data.create_by)}
              );`;
      connection.query(sql_school, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err });
        } else {
          resolve({ data: res, require: true });
        }
      });
    } else if (data.addresses != "") {
      let sql = "";
      data.addresses?.map((item, index) => {
        let address_table_uuid = uuidv4();
        sql += `
          INSERT INTO ${db["base"]}.tb_address 
          (address_table_uuid, header, house_no, village_no, road, province_table_uuid, distrist_table_uuid, 
              sub_district_table_uuid, address_description, ref_uuid, ref_type, is_active, 
              create_date, create_by,zip_code) 
          VALUES (
              ${connection.escape(address_table_uuid)},
              ${connection.escape(item.header)}, 
              ${connection.escape(item.house_no)}, 
              ${connection.escape(item.village_no)}, 
              ${connection.escape(item.road)},
              ${connection.escape(item.province_table_uuid)}, 
              ${connection.escape(item.distrist_table_uuid)}, 
              ${connection.escape(item.sub_district_table_uuid)},
              ${connection.escape(item.address_description)},
              ${connection.escape(data.ref_uuid)}, 
              ${connection.escape(index)}, 
              true,
              now(),
              ${connection.escape(data.create_by)},
              ${connection.escape(item.zip_code)}
              );`;
      });
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err });
        } else {
          resolve({ data: res, require: true });
        }
      });
    } else {
      resolve({ data: [], require: true });
    }
  });
};

Task.updateAddressById = function updateAddressById(data, connection) {
  return new Promise((resolve, reject) => {
    if (data.address_table_uuid != "" && (data.addresses == '' || data.addresses == null)) {
      // Update query for a single address using address_table_uuid
      let sql_school = `
        UPDATE ${db["base"]}.tb_address 
        SET 
          header = ${connection.escape(data.header)},
          house_no = ${connection.escape(data.house_no)},
          village_no = ${connection.escape(data.village_no)},
          road = ${connection.escape(data.road)},
          province_table_uuid = ${connection.escape(data.province_table_uuid)},
          distrist_table_uuid = ${connection.escape(data.distrist_table_uuid)},
          sub_district_table_uuid = ${connection.escape(data.sub_district_table_uuid)},
          address_description = ${connection.escape(data.address_description)},
          ref_uuid = ${connection.escape(data.ref_uuid)},
          create_date = now(),
          create_by = ${connection.escape(data.create_by)}
        WHERE address_table_uuid = ${connection.escape(data.address_table_uuid)};`;
      connection.query(sql_school, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err });
        } else {
          resolve({ data: res, require: true });
        }
      });
    } else if (data.addresses != "") {
      let sql = "";
      data.addresses?.map((item, index) => {
        // Update query for each address using address_table_uuid
        sql += `
          UPDATE ${db["base"]}.tb_address 
          SET 
            house_no = ${connection.escape(item.house_no)},
            village_no = ${connection.escape(item.village_no)},
            road = ${connection.escape(item.road)},
            province_table_uuid = ${connection.escape(item.province_table_uuid)},
            distrist_table_uuid = ${connection.escape(item.distrist_table_uuid)},
            sub_district_table_uuid = ${connection.escape(item.sub_district_table_uuid)},
            address_description = ${connection.escape(item.address_description)},
            zip_code = ${connection.escape(item.zip_code)}
            WHERE address_table_uuid = ${connection.escape(item.address_table_uuid)};`;
      });
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err });
        } else {
          resolve({ data: res, require: true });
        }
      });
    } else {
      resolve({ data: [], require: true });
    }
  });
};

Task.deleteAddressById = function deleteAddressById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_address WHERE address_table_uuid = ${connection.escape(
      data.address_table_uuid
    )}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.insertAddressNoId = function insertAddressNoId(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `INSERT INTO ${db["base"]}.tb_address 
        (address_table_uuid, house_no, village_no, road, province_table_uuid, distrist_table_uuid, 
            sub_district_table_uuid, ref_uuid, ref_type, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(data.address_table_uuid)},
            ${connection.escape(data.house_no)}, 
            ${connection.escape(data.village_no)}, 
            ${connection.escape(data.road)},
            ${connection.escape(data.province_table_uuid)}, 
            ${connection.escape(data.distrist_table_uuid)}, 
            ${connection.escape(data.sub_district_table_uuid)},
            ${connection.escape(data.ref_uuid)}, 
            ${connection.escape(data.ref_type)}, 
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

module.exports = Task;
