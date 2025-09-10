const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (Task) {
  this.Task = Task.Task
  this.status = Task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")
Task.getStaffBy = function getStaffBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_staff_status = ""
    var str_staff_contract = ""
    var str_uuids = ""
    let condition = ""
    let select = ''
    let join = ''
    if (data.staff_status) {
      str_staff_status = `AND tb1.staff_status IN (${connection.escape(data.staff_status)})`
    }
    if (data.staff_contract) {
      str_staff_contract = `AND tb1.staff_contract LIKE ('%${data.staff_contract}%')`
    }
    if (data.uuids) {
      str_uuids = `AND tb1.staff_table_uuid IN (${data.uuids.map((id) => connection.escape(id)).join(", ")})`
    }
    if(data.school_table_uuid !== '' && data.school_table_uuid !== undefined && check_school_table_uuid === undefined){
      condition += `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
    }
    if(data.school_in !== '' && data.school_in !== undefined && check_school_table_uuid === undefined){
      condition += `AND tb1.staff_table_uuid IN (${connection.escape(data.school_in)})`
    }
    if(data.org_case === 1)
    {
      select += `tb2.base64,`
      join += `LEFT JOIN ${db['base']}.tb_attachment as tb2 ON tb2.ref_id = tb1.staff_table_uuid`
    }
    let sql =
      `
                    SELECT 
                    tb1.*, 
                    ${select}
                    COALESCE((SELECT title FROM ${db["base"]}.tb_title WHERE tb_title.title_table_uuid = tb1.title_table_uuid),null) as title_name,
                    COALESCE((SELECT position_name FROM ${db["base"]}.tb_position WHERE tb_position.position_table_uuid = tb1.position_first),null) as position_name,
                    COALESCE((SELECT school_name FROM ${db["base"]}.tb_school WHERE tb_school.school_table_uuid = tb1.school_table_uuid),null) as school_name
                    FROM ${db["base"]}.tb_staff AS tb1
                    ${join}
                    WHERE 1
                    ${condition}
                    ${str_staff_status}
                    ${str_staff_contract}
                    ${str_uuids}
                    ${str_uuids}
                    ${mTools.getCondition(school_table_uuid)}
                    ${mTools.getCheckCondition(check_school_table_uuid)}
                    ORDER BY tb1.first_name;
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

Task.getNumberStaffBy = function getNumberStaffBy(data, connection) {
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  let check_year_term = schoolUUIDHelper.getCheckYearTermUUID() || "";
  let year_term = check_year_term ? check_year_term.toString().trim().replace(/'/g, "") : "";
  let [yearFilter, termFilter] = year_term ? year_term.split("/") : ["", ""];
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT 
            COUNT(tb1.staff_table_uuid) AS number_staff
            FROM ${db["base"]}.tb_staff AS tb1
            WHERE 1 ${mTools.getCheckConditionSchool(check_school_table_uuid)}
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

Task.getStaffById = function getStaffById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT 
                tb1.*, 
                tb2.position_name, 
                tb3.school_name,
                tb4.first_name AS first_name_parent,
                tb4.last_name AS last_name_parent,
                tb4.birthday AS birthday_parent,
                tb4.phone_number AS phone_number_parent,
                tb4.email AS email_parent,
                tb4.title_table_uuid AS parent_title_table_uuid,
                tb4.religion AS religion_parent,
                tb1.first_name,
                tb1.last_name,
                tb1.religion,
                tb1.birthday,
                tb1.title_table_uuid,
                tb1.phone_number,
                tb1.email
                FROM ${db["base"]}.tb_staff AS tb1
                LEFT JOIN ${db["base"]}.tb_position AS tb2 ON tb1.position_table_uuid = tb2.position_table_uuid
                LEFT JOIN ${db["base"]}.tb_school AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_parent AS tb4 ON tb1.parent_table_uuid = tb4.parent_table_uuid
                WHERE tb1.staff_table_uuid = ${connection.escape(data.staff_table_uuid)}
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

Task.insertStaff = function insertStaff(data, connection) {
  return new Promise((resolve, reject) => {
    const staff_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_staff 
        (
            staff_table_uuid, title_table_uuid, first_name, last_name, parent_table_uuid, id_card,learning_sub_group_table_uuid, nationality, ethnicity, religion, age_personel, ingredient, age_work, contract_date,
            position_first, position_second, branch, major, minor, academic_standing, status_work, bank,account , first_name_eng, last_name_eng , address,
            school_table_uuid, phone_number, email, education_table_uuid, position_table_uuid, province_table_uuid, distrist_table_uuid, sub_district_table_uuid, address_description ,
            start_day, start_date_here, staff_contract,staff_status, birthday, is_active, create_date,  create_by, user_id,bank_name
        )
    VALUES (
      ${connection.escape(staff_table_uuid)}, 
      ${connection.escape(data.title_table_uuid)},
      ${connection.escape(data.first_name)},
      ${connection.escape(data.last_name)},
      ${connection.escape(data.parent_table_uuid)},
      ${connection.escape(data.id_card)},
      ${connection.escape(data.learning_sub_group_table_uuid)},
      ${connection.escape(data.nationality)},
      ${connection.escape(data.ethnicity)},
      ${connection.escape(data.religion)},
      ${connection.escape(data.age_personel)},
      ${connection.escape(data.ingredient)},
      ${connection.escape(data.age_work)},
      ${connection.escape(data.contract_date)},
      ${connection.escape(data.position_first)},
      ${connection.escape(data.position_second)},
      ${connection.escape(data.branch)},
      ${connection.escape(data.major)},
      ${connection.escape(data.minor)},
      ${connection.escape(data.academic_standing)},
      ${connection.escape(data.status_work)},
      ${connection.escape(data.bank)},
      ${connection.escape(data.account)},
      ${connection.escape(data.first_name_eng)},
      ${connection.escape(data.last_name_eng)},
      ${connection.escape(data.address)},
      ${connection.escape(data.school_table_uuid)},
      ${connection.escape(data.phone_number)},
      ${connection.escape(data.email)},
      ${connection.escape(data.education_table_uuid)},
      ${connection.escape(data.position_table_uuid)},
      ${connection.escape(data.province_table_uuid)},
      ${connection.escape(data.distrist_table_uuid)},
      ${connection.escape(data.sub_district_table_uuid)},
      ${connection.escape(data.address_description)},
      ${connection.escape(data.start_day)},
      ${connection.escape(data.start_date_here)},
      ${connection.escape(data.staff_contract)},
      ${connection.escape(data.staff_status)},
      ${connection.escape(data.birthday)},
      true,
      now(),
      ${connection.escape(data.create_by)},
      ${connection.escape(data.user_id)},
      ${connection.escape(data.bank_name)}
    )`
    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: staff_table_uuid }, require: true })
      }
    })
  })
}

function formatDateThai(inputDate) {
  if(inputDate == '' || inputDate == undefined || inputDate == '-'){
    return ''
  }
  const thaiMonthNames = [
    "มกราคม",
    "กุมภาพันธ์",
    "มีนาคม",
    "เมษายน",
    "พฤษภาคม",
    "มิถุนายน",
    "กรกฎาคม",
    "สิงหาคม",
    "กันยายน",
    "ตุลาคม",
    "พฤศจิกายน",
    "ธันวาคม",
  ]
  const dateParts = inputDate.split(" ")
  const day = parseInt(dateParts[0])
  const thaiMonth = dateParts[1]
  const year = parseInt(dateParts[2])
  const monthIndex = thaiMonthNames.findIndex((month) => month === thaiMonth)
  const formattedDate = new Date(year, monthIndex, day)
  const yyyy = formattedDate.getFullYear().toString()
  const mm = (formattedDate.getMonth() + 1).toString().padStart(2, "0") 
  const dd = formattedDate.getDate().toString().padStart(2, "0")
  return `${yyyy}-${mm}-${dd}`
}

Task.insertUploadStaff = function insertUploadStaff(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ""
    data.staff_list.map((item) => {
      let staff_table_uuid = uuidv4()
      let parent_table_uuid = uuidv4()
      let regalia_table_uuid = uuidv4()
      let attachment_table_uuid = uuidv4()
      sql += `
      INSERT INTO ${db["base"]}.tb_staff SET 
            staff_table_uuid = ${connection.escape(staff_table_uuid)}, 
            title_table_uuid = (select title_table_uuid from ${db["base"]}.tb_title WHERE title = ${connection.escape(item.title_name)} limit 1 ),
            first_name = ${connection.escape(item.first_name)},
            last_name = ${connection.escape(item.last_name)},
            parent_table_uuid = ${connection.escape(parent_table_uuid)},
            id_card = ${connection.escape(item.id_card)},
            nationality = ${connection.escape(item.nationality)},
            ethnicity = ${connection.escape(item.ethnicity)},
            religion = ${connection.escape(item.religion)},
            birthday = ${connection.escape(formatDateThai(item.birthday))},
            ingredient = ${connection.escape(item.ingredient == 'อัตราจ้าง'?'employee':'personal')},
            position_first = (SELECT position_table_uuid FROM ${db["base"]}.tb_position WHERE position_name = ${connection.escape(item.position_first)} limit 1),
            major = ${connection.escape(item.major)},
            minor = ${connection.escape(item.minor)},
            academic_standing = ${connection.escape(item.academic_standing)},
            bank = ${connection.escape(item.bank)},
            account = ${connection.escape(item.bank_account)},
            first_name_eng = ${connection.escape(item.first_name_eng)},
            last_name_eng = ${connection.escape(item.last_name_eng)},
            school_table_uuid = ${connection.escape(data.school_table_uuid)},
            phone_number = ${connection.escape(item.phone_number != '' && item.phone_number !=undefined?item.phone_number.replace(/[+\-*\/\s]/g, ""):'-')},
            email = ${connection.escape(item.email)},
            education_table_uuid = (SELECT education_table_uuid FROM ${db["base"]}.tb_education WHERE ${connection.escape(item.education_table_uuid)} limit 1),
            position_table_uuid = (SELECT position_table_uuid FROM ${db["base"]}.tb_position WHERE position_name = ${connection.escape(item.position_first)} limit 1),
            province_table_uuid = (SELECT IFNULL(id, '') FROM ${db["base"]}.tb_provinces WHERE name_th = ${connection.escape(item.province.trim())} limit 1),
            distrist_table_uuid = (SELECT COALESCE(id, '') 
                                    FROM ${db["base"]}.tb_district 
                                    WHERE name_th LIKE '${(item.district.trim())}%' AND id IN ( 
                                      SELECT  amphure_id
                                      FROM ${db['base']}.tb_tambons
                                      WHERE name_th LIKE  '${(item.sup_district.trim())}%' )AND province_id = 
                                        (SELECT IFNULL(id, '') 
                                          FROM ${db["base"]}.tb_provinces 
                                          WHERE name_th = ${connection.escape(item.province.trim())} limit 1)),
            sub_district_table_uuid =(SELECT COALESCE(id, '') 
                                        FROM ${db["base"]}.tb_tambons 
                                        WHERE name_th = ${connection.escape(item.sup_district.trim())} AND amphure_id IN (
                                          SELECT id 
                                          FROM ${db["base"]}.tb_district 
                                          WHERE name_th LIKE '${(item.district.trim())}%' AND province_id = 
                                          (SELECT IFNULL(id, '') 
                                            FROM ${db["base"]}.tb_provinces 
                                            WHERE name_th = ${connection.escape(item.province.trim())} limit 1))
                                          ),

            address_description = ${connection.escape(item.address_description)},
            start_day = ${connection.escape(formatDateThai(item.start_day))},
            start_date_here = ${connection.escape(formatDateThai(item.start_date_here))},
            contract_date = ${connection.escape(formatDateThai(item.contract_date))},
            staff_contract = ${connection.escape(formatDateThai(item.staff_contract))},
            staff_status = 1,
            is_active = true,
            create_date = now(),
            create_by = ${connection.escape(data.username)},
            bank_name = ${connection.escape(item.bank_name)};

            INSERT INTO ${db["base"]}.tb_parent SET 
              parent_table_uuid = ${connection.escape(parent_table_uuid)},
              is_active = true,
              create_date = NOW(),  
              create_by = ${connection.escape(data.username)},
              school_table_uuid = ${connection.escape(data.school_table_uuid)};

            INSERT INTO ${db["base"]}.tb_regalia SET
                  regalia_table_uuid = ${connection.escape(regalia_table_uuid)},
                  staff_table_uuid = ${connection.escape(staff_table_uuid)},
                  is_active = true,
                  create_date = now(),
                  create_by = ${connection.escape(data.username)};

            INSERT INTO ${db["base"]}.tb_attachment SET
                  attachment_table_uuid = ${connection.escape(attachment_table_uuid)},
                  ref_id = ${connection.escape(staff_table_uuid)},
                  create_by = ${connection.escape(data.username)};
              
            `
    })
    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: [], require: true })
      }
    })
  })
}

Task.updateStaffById = function updateStaffById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_staff SET 
          title_table_uuid  =  ${connection.escape(data.title_table_uuid)},
          first_name  =  ${connection.escape(data.first_name)},
          last_name  =  ${connection.escape(data.last_name)},
          id_card  =  ${connection.escape(data.id_card)},
          learning_sub_group_table_uuid  =  ${connection.escape(data.learning_sub_group_table_uuid)},
          nationality  =  ${connection.escape(data.nationality)},
          ethnicity  =  ${connection.escape(data.ethnicity)},
          religion  =  ${connection.escape(data.religion)},
          age_personel  =  ${connection.escape(data.age_personel)},
          ingredient  =  ${connection.escape(data.ingredient)},
          age_work  =  ${connection.escape(data.age_work)},
          contract_date  =  ${connection.escape(data.contract_date)},
          position_first  =  ${connection.escape(data.position_first)},
          position_second  =  ${connection.escape(data.position_second)},
          branch  =  ${connection.escape(data.branch)},
          major  =  ${connection.escape(data.major)},
          minor  =  ${connection.escape(data.minor)},
          academic_standing  =  ${connection.escape(data.academic_standing)},
          status_work  =  ${connection.escape(data.status_work)},
          bank  =  ${connection.escape(data.bank)},
          account  =  ${connection.escape(data.account)},
          first_name_eng  =  ${connection.escape(data.first_name_eng)},
          last_name_eng  =  ${connection.escape(data.last_name_eng)},
          address  =  ${connection.escape(data.address)},
          school_table_uuid  =  ${connection.escape(data.school_table_uuid)},
          phone_number  =  ${connection.escape(data.phone_number.replace(/[+\-*\/]/g, ""))},
          email  =  ${connection.escape(data.email)},
          education_table_uuid  =  ${connection.escape(data.education_table_uuid)},
          position_table_uuid  =  ${connection.escape(data.position_table_uuid)},
          province_table_uuid  =  ${connection.escape(data.province_table_uuid)},
          distrist_table_uuid  =  ${connection.escape(data.distrist_table_uuid)},
          sub_district_table_uuid  =  ${connection.escape(data.sub_district_table_uuid)},
          address_description  =  ${connection.escape(data.address_description)},
          start_day  =  ${connection.escape(data.start_day)},
          start_date_here  =  ${connection.escape(data.start_date_here)},
          staff_contract  =  ${connection.escape(data.staff_contract)},
          staff_status  =  ${connection.escape(data.staff_status)},
          birthday  =  ${connection.escape(data.birthday)},
          update_date  =  now(),
          update_by  =  ${connection.escape(data.update_by)},
          user_id  =  ${connection.escape(data.user_id)},
          bank_name  =  ${connection.escape(data.bank_name)}
        WHERE staff_table_uuid = ${connection.escape(data.staff_table_uuid)}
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

Task.deleteStaffById = function deleteStaffById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_staff WHERE staff_table_uuid = ${connection.escape(data.staff_table_uuid)}`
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
