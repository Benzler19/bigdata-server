const db = require("../../configs/db.json");
const eNum = require("../../enum/enum");
const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcrypt");
const saltRounds = 10;

const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");

Task.getStudentByClasroomId = function getStudentByClasroomId(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT * FROM ${db["base"]}.tb_student AS tb1 
      WHERE tb1.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)} 
      GROUP BY student_table_uuid
      ORDER BY tb1.student_code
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

Task.getStudentBy = function getStudentBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    var str_student_status = "";
    let condition = " ";
    var str_uuids = "";
    let select = "";
    let group_year_class = "";
    if (data.school_table_uuid !== "" && data.school_table_uuid !== undefined && check_school_table_uuid === undefined) {
      condition += `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`;
    }
    if (data.classroom_table_uuid && data.classroom_table_uuid !== undefined) {
      condition += `AND tb1.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}`;
    }
    if (data.year_class_table_uuid && data.year_class_table_uuid !== undefined) {
      condition += `AND tb1.year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}`;
    }
    if (data.student_status) {
      str_student_status = `AND tb1.student_status = (${connection.escape(data.student_status)})`;
    }
    if (data.uuids) {
      str_uuids = `AND tb1.student_table_uuid IN (${data.uuids.map((id) => connection.escape(id)).join(", ")})`;
    }
    if (data.group_year_class_select) {
      group_year_class = `AND tb1.year_class_table_uuid IN (${data.group_year_class_select.map((id) => connection.escape(id)).join(", ")})`;
    }
    if (data.student_in !== "" && data.student_in !== undefined && check_school_table_uuid === undefined) {
      condition += `AND tb1.student_table_uuid IN (${connection.escape(data.student_in)})`;
      select += ` COALESCE((SELECT group_concat( music, sport, communicate, art, etc)  
                  FROM tb_talent WHERE ${db["base"]}.tb_talent.talent_table_uuid COLLATE utf8mb4_general_ci = tb1.talent_table_uuid),NULL) as talent,
                  COALESCE((SELECT group_concat(vision_defectiveness, heard_defectiveness, intelligence_defectiveness, physical_defectiveness, learn_defectiveness, behavior_defectiveness, communicate_defectiveness, autism_defectiveness, duplicate_defectiveness)  
                    FROM tb_co_education 
                    WHERE ${db["base"]}.tb_co_education.co_education_table_uuid COLLATE utf8mb4_general_ci = tb1.co_education_table_uuid),NULL) as co_education,`;
    }
    let sql = `
      SELECT 
            tb1.*,             ${select}
            COALESCE((SELECT school_name FROM tb_school WHERE ${db["base"]}.tb_school.school_table_uuid = tb1.school_table_uuid),NULL) as school_name,
            COALESCE((SELECT classroom_name FROM tb_classroom WHERE ${
              db["base"]
            }.tb_classroom.classroom_table_uuid = tb1.classroom_table_uuid),NULL) as classroom_name,
            COALESCE((SELECT year_class_name FROM tb_year_class WHERE ${
              db["base"]
            }.tb_year_class.year_class_table_uuid = tb1.year_class_table_uuid),NULL) as year_class_name,
            COALESCE((
              SELECT music FROM ${db["base"]}.tb_talent 
              WHERE tb_talent.talent_table_uuid = tb1.talent_table_uuid COLLATE utf8mb4_general_ci
              ), NULL) as music,
            COALESCE((
              SELECT sport FROM ${db["base"]}.tb_talent 
              WHERE tb_talent.talent_table_uuid = tb1.talent_table_uuid COLLATE utf8mb4_general_ci
              ), NULL) as sport,
              COALESCE((
                SELECT communicate FROM ${db["base"]}.tb_talent 
                WHERE tb_talent.talent_table_uuid = tb1.talent_table_uuid COLLATE utf8mb4_general_ci
                ), NULL) as communicate,
              COALESCE((
                SELECT art FROM ${db["base"]}.tb_talent 
                WHERE tb_talent.talent_table_uuid = tb1.talent_table_uuid COLLATE utf8mb4_general_ci
                ), NULL) as art,
              COALESCE((
                SELECT etc FROM ${db["base"]}.tb_talent 
                WHERE tb_talent.talent_table_uuid = tb1.talent_table_uuid COLLATE utf8mb4_general_ci
                ), NULL) as etc
            FROM ${db["base"]}.tb_student AS tb1
            WHERE 1
            ${str_student_status}
            ${str_uuids}
            ${condition}
            ${group_year_class}
            ${mTools.getCondition(school_table_uuid)}
            ${mTools.getCheckCondition(check_school_table_uuid)}
            ORDER BY
            school_name ASC,
            year_class_name ASC,
            CAST(SUBSTRING_INDEX(classroom_name, '/', -1) AS SIGNED) ASC,
            tb1.student_code ASC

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

Task.getNumberStudentBy = function getNumberStudentBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  let check_year_term = schoolUUIDHelper.getCheckYearTermUUID() || "";
  let year_term = check_year_term ? check_year_term.toString().trim().replace(/'/g, "") : "";
  let [yearFilter, termFilter] = year_term ? year_term.split("/") : ["", ""];
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT 
            COUNT(tb1.student_table_uuid) AS number_student
            FROM ${db["base"]}.tb_student AS tb1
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

Task.getStudentById = function getStudentById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
            SELECT
            tb1.*, 
            tb2.house_no, tb2.village_no, tb2.road, tb2.address_description, tb2.province_table_uuid, 
            tb2.distrist_table_uuid, tb2.sub_district_table_uuid,
            tb3.school_name,
            tb4.classroom_name,
            tb5.name_th AS provinces_name,
            tb6.name_th AS amphures_name, 
            tb7.name_th AS tambons_name, 
            tb7.zip_code,
            tb8.*,
            tb9.*,
            IFNULL(tb10.base64,'') as base64,
            tb11.year_class_name,
            tb12.learning_sub_group_name
            FROM ${db["base"]}.tb_student AS tb1
            LEFT JOIN ${db["base"]}.tb_address AS tb2 ON tb1.address_table_uuid = tb2.address_table_uuid
            LEFT JOIN ${db["base"]}.tb_school AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
            LEFT JOIN ${db["base"]}.tb_classroom AS tb4 ON tb1.classroom_table_uuid = tb4.classroom_table_uuid
            LEFT JOIN ${db["base"]}.tb_provinces AS tb5 ON tb2.province_table_uuid = tb5.id
            LEFT JOIN ${db["base"]}.tb_amphures AS tb6 ON tb2.distrist_table_uuid = tb6.id
            LEFT JOIN ${db["base"]}.tb_tambons AS tb7 ON tb2.sub_district_table_uuid = tb7.id
            LEFT JOIN ${db["base"]}.tb_talent as tb8 on tb1.talent_table_uuid COLLATE utf8mb4_general_ci = tb8.talent_table_uuid
            LEFT JOIN ${db["base"]}.tb_co_education as tb9 on tb1.co_education_table_uuid COLLATE utf8mb4_general_ci = tb9.co_education_table_uuid
            LEFT JOIN ${db["base"]}.tb_attachment as tb10 on tb1.student_table_uuid = tb10.ref_id
            LEFT JOIN ${db["base"]}.tb_year_class as tb11 on tb1.year_class_table_uuid = tb11.year_class_table_uuid
            LEFT JOIN ${db["base"]}.tb_learning_sub_group AS tb12 ON tb1.learning_sub_group_table_uuid = tb12.learning_sub_group_table_uuid
            WHERE tb1.student_table_uuid = ${connection.escape(data.student_table_uuid)}
            ORDER BY tb1.num ASC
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
//convert thaidate to sqldate
function convertThaiToSQLDate(data) {
  if (data) {
    const [day, month, year] = data.split("/");
    const js_date = new Date(year, month, day);
    const sql_date = js_date.toISOString().slice(0, 10);
    return sql_date;
  } else {
    return;
  }
}
function getLastCharacter(data) {
  if (typeof data === "string" && data.length > 1) {
    // return data.charAt(data.length - 1); // Return last character
    return [...data.trim()].findLast((char) => /\d/.test(char)) || null;
  } else {
    return null;
  }
}
function passGeneration(data) {
  if (data !== "" && data !== undefined) {
    return bcrypt.hash(data, saltRounds);
  } else {
    return null;
  }
}
Task.insertStudentLEC = function insertStudentLEC(data, connection) {
  return new Promise((resolve, reject) => {
    // Validate input data
    if (!data?.lec?.length || !connection) {
      return reject({
        data: [],
        require: false,
        err: new Error("Invalid input data or connection"),
      });
    }

    // Start database transaction
    connection.beginTransaction(async (transactionErr) => {
      if (transactionErr) {
        return reject({
          data: [],
          require: false,
          err: transactionErr,
        });
      }

      try {
        // Check for duplicate ID cards in the database
        const idCards = data.lec.map((item) => item.id_card.trim());
        const duplicateCheckQuery = `
          SELECT tb1.id_card, tb2.school_name 
          FROM ${db["base"]}.tb_student AS tb1 
          LEFT JOIN ${db["base"]}.tb_school as tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
          WHERE tb1.id_card IN (${idCards.map((id) => connection.escape(id)).join(",")})
            AND tb1.is_active = true
        `;

        const duplicates = await new Promise((resolve, reject) => {
          connection.query(duplicateCheckQuery, (err, results) => {
            if (err) {
              reject(err);
            } else resolve(results);
          });
        });

        // Check for duplicates within the input data itself
        const inputDuplicates = idCards.filter((id, index) => idCards.indexOf(id) !== index);

        if (duplicates.length > 0 || inputDuplicates.length > 0) {
          const duplicateDetails = {
            databaseDuplicates: duplicates.map((d) => ({
              id_card: d.id_card,
              school_name: d.school_name,
            })),
            inputDuplicates: inputDuplicates,
          };

          const duplicateMessages = [];
          if (duplicateDetails.databaseDuplicates.length > 0) {
            const dbDupStrings = duplicateDetails.databaseDuplicates.map(
              (d) => `${d.id_card} (${d.school_name || "-"})`
            );
            duplicateMessages.push(dbDupStrings);
          }

          // Rollback the transaction
          await new Promise((resolveRollback) => {
            connection.rollback(() => resolveRollback());
          });
          return reject({
            data: [],
            require: false,
            err: {
              code: "ER_DUP_ENTRY",
              message: "Duplicate ID cards found.",
              details: duplicateMessages,
            },
          });
        }

        // Prepare and execute queries for each student
        const executeStudentQueries = async (item) => {
          // Generate UUIDs
          const uuids = {
            student: uuidv4(),
            coEducation: uuidv4(),
            talent: uuidv4(),
            user: uuidv4(),
            parent1: uuidv4(),
            parent2: uuidv4(),
            parent3: uuidv4(),
            addressParent: uuidv4(),
            addressParent1: uuidv4(),
          };

          // Lookup functions with safe fallbacks
          const getLookupId = (enumList, name, defaultId = 1) => {
            const found = enumList.find((val) => val.name === name);
            return found ? found.id : defaultId;
          };

          // Lookup values
          const lookups = {
            parentType: getLookupId(eNum.parentType, item.parent_type),
            gender: getLookupId(eNum.sexEnum, item.gender, 3),
            studentStatus: getLookupId(eNum.student_status, item.student_status, 2),
            nationality: getLookupId(eNum.enum_nationality, item.nationality),
            program: getLookupId(eNum.enum_nationality, item.program),
          };

          // Generate hashed password
          const hashedPassword = await passGeneration(item.id_card.trim());

          // Prepare queries
          const queries = [
            // Address queries (residential)
            `INSERT INTO ${db["base"]}.tb_address 
              SET
                address_table_uuid = ${connection.escape(uuids.addressParent)},
                house_no = ${connection.escape(item.house_no || "")}, 
                village_no = ${connection.escape(item.village_no || "")}, 
                road = ${connection.escape(item.road || "")},
                province_table_uuid = (SELECT IFNULL(id, '') FROM ${db["base"]}.tb_provinces WHERE name_th = ${connection.escape(
              item.province_name
            )} LIMIT 1),
                distrist_table_uuid = (SELECT IFNULL(id, '') FROM ${db["base"]}.tb_district WHERE name_th = ${connection.escape(
              item.district_name
            )} LIMIT 1),
                sub_district_table_uuid = (SELECT IFNULL(id, '') FROM ${db["base"]}.tb_tambons WHERE name_th = ${connection.escape(
              item.sub_district_name
            )} AND amphure_id IN (SELECT id FROM ${db["base"]}.tb_district WHERE name_th = ${connection.escape(item.district_name)}) LIMIT 1),
                address_description = ${connection.escape(item.address_description || "")}, 
                ref_uuid = ${connection.escape(uuids.parent3)}, 
                ref_type = 0, 
                create_date = NOW(),
                create_by = ${connection.escape(item.create_by)},
                header = ${connection.escape("ที่อยู่ตามทะเบียนบ้าน")},
                zip_code = ${connection.escape(item.post || "")};`,

            // Address queries (current)
            `INSERT INTO ${db["base"]}.tb_address 
              SET
                address_table_uuid = ${connection.escape(uuids.addressParent1)},
                house_no = ${connection.escape(item.house_no1 || "")}, 
                village_no = ${connection.escape(item.village_no1 || "")}, 
                road = ${connection.escape(item.road1 || "")},
                province_table_uuid = (SELECT IFNULL(id, '') FROM ${db["base"]}.tb_provinces WHERE name_th = ${connection.escape(
              item.province_name1
            )} LIMIT 1),
                distrist_table_uuid = (SELECT IFNULL(id, '') FROM ${db["base"]}.tb_district WHERE name_th = ${connection.escape(
              item.district_name1
            )} LIMIT 1),
                sub_district_table_uuid = (SELECT IFNULL(id, '') FROM ${db["base"]}.tb_tambons WHERE name_th = ${connection.escape(
              item.sub_district_name1
            )} AND amphure_id IN (SELECT id FROM ${db["base"]}.tb_district WHERE name_th = ${connection.escape(item.district_name1)}) LIMIT 1),
                address_description = ${connection.escape(item.address_description || "")},
                ref_uuid = ${connection.escape(uuids.parent3)}, 
                ref_type = 1, 
                create_date = NOW(),
                create_by = ${connection.escape(item.create_by)},
                header = ${connection.escape("ที่อยู่ปัจจุบัน")},
                zip_code = ${connection.escape(item.post1 || "")};`,

            // Guardian parent query
            `INSERT INTO ${db["base"]}.tb_parent SET 
              parent_table_uuid = ${connection.escape(uuids.parent3)},
              header = ${connection.escape("ผู้ปกครอง")},
              title_table_uuid = (SELECT IFNULL(title_table_uuid, '') FROM ${db["base"]}.tb_title WHERE title = ${connection.escape(
              item.title3
            )} LIMIT 1),
              first_name = ${connection.escape(item.first_name3 || "")},
              last_name = ${connection.escape(item.last_name3 || "")},
              parent_code = ${connection.escape(item.parent_code || "")},
              phone_number = ${connection.escape(item.tel3 || "")},
              email = ${connection.escape(item.email || "")},
              line_id = ${connection.escape(item.line_id || "")},
              office = ${connection.escape(item.job3 || "")},
              office_phone_number = ${connection.escape(item.office_phone_number || "")},
              parent_type = ${connection.escape(lookups.parentType)},
              parent_related = ${connection.escape(item.parent_related || "")},
              is_active = true,
              create_date = NOW(),
              ref_uuid = ${connection.escape(uuids.parent3)},
              create_by = ${connection.escape(item.create_by)},
              religion = ${connection.escape(item.religion3 || "")},
              income = ${connection.escape(item.income3 || "")},
              entitled_tuition_fee = ${connection.escape(item.entitled_tuition_fee || "")},
              treatment_entitled_fee = ${connection.escape(item.treatment_entitled_fee || "")},
              user_id = ${connection.escape(item.user_id || "")};`,

            // Father parent query
            `INSERT INTO ${db["base"]}.tb_parent SET 
              parent_table_uuid = ${connection.escape(uuids.parent1)},
              header = ${connection.escape("ข้อมูลผู้บิดา")},
              title_table_uuid = (SELECT IFNULL(title_table_uuid, '') FROM ${db["base"]}.tb_title WHERE title = ${connection.escape(
              item.title
            )} LIMIT 1),
              first_name = ${connection.escape(item.first_name1)},
              last_name = ${connection.escape(item.last_name1)},
              parent_code = ${connection.escape(item.parent_code)},
              birthday = ${connection.escape(convertThaiToSQLDate(item.birthday))},
              phone_number = ${connection.escape(item.tel)},
              email = ${connection.escape(item.email)},
              line_id = ${connection.escape(item.line_id)},
              office = ${connection.escape(item.job1)},
              office_phone_number = ${connection.escape(item.office_phone_number)},
              parent_type = 1,
              ref_uuid = ${connection.escape(uuids.parent3)},
              parent_related = ${connection.escape(uuids.parent3)},
              is_active = true,
              create_date = NOW(),
              create_by = ${connection.escape(item.create_by)},
              religion = ${connection.escape(item.religion1)},
              income = ${connection.escape(item.income1)},
              user_id = ${connection.escape(item.user_id)};`,

            // Mother parent query
            `INSERT INTO ${db["base"]}.tb_parent SET 
              parent_table_uuid = ${connection.escape(uuids.parent2)},
              title_table_uuid = (SELECT IFNULL(title_table_uuid, '') FROM ${db["base"]}.tb_title WHERE title = ${connection.escape(
              item.title2
            )} LIMIT 1),
              header = ${connection.escape("ข้อมูลมารดา")},
              first_name = ${connection.escape(item.first_name2)},
              last_name = ${connection.escape(item.last_name2)},
              parent_code = ${connection.escape(item.parent_code)},
              birthday = ${connection.escape(convertThaiToSQLDate(item.birthday))},
              phone_number = ${connection.escape(item.tel2)},
              email = ${connection.escape(item.email)},
              line_id = ${connection.escape(item.line_id)},
              office = ${connection.escape(item.job2)},
              office_phone_number = ${connection.escape(item.office_phone_number)},
              parent_type = 2,
              parent_related = ${connection.escape(uuids.parent3)},
              is_active = true,
              create_date = NOW(),
              create_by = ${connection.escape(item.create_by)},
              ref_uuid = ${connection.escape(uuids.parent3)},
              religion = ${connection.escape(item.religion1)},
              income = ${connection.escape(item.income2)},
              user_id = ${connection.escape(item.user_id)};`,

            // Co-education query
            `INSERT INTO ${db["base"]}.tb_co_education 
              (
                co_education_table_uuid, vision_defectiveness, heard_defectiveness, 
                intelligence_defectiveness, physical_defectiveness,
                learn_defectiveness, behavior_defectiveness, communicate_defectiveness, 
                autism_defectiveness, duplicate_defectiveness,
                school_table_uuid, create_date, create_by
              )
              VALUES (
                ${connection.escape(uuids.coEducation)}, 
                ${connection.escape(item.vision_defectiveness)},
                ${connection.escape(item.heard_defectiveness)},
                ${connection.escape(item.intelligence_defectiveness)},
                ${connection.escape(item.physical_defectiveness)},
                ${connection.escape(item.learn_defectiveness)},
                ${connection.escape(item.behavior_defectiveness)},
                ${connection.escape(item.communicate_defectiveness)},
                ${connection.escape(item.autism_defectiveness)},
                ${connection.escape(item.duplicate_defectiveness)},
                ${connection.escape(data.school_table_uuid)},
                NOW(),
                ${connection.escape(data.user_id)}
              );`,

            // Talent query
            `INSERT INTO ${db["base"]}.tb_talent 
              (
                talent_table_uuid, music, sport, communicate, art, etc,
                school_table_uuid, create_date, create_by
              )
              VALUES (
                ${connection.escape(uuids.talent)}, 
                ${connection.escape(item.music)},
                ${connection.escape(item.sport)},
                ${connection.escape(item.communicate)},
                ${connection.escape(item.art)},
                ${connection.escape(item.etc)},
                ${connection.escape(data.school_table_uuid)},
                NOW(),
                ${connection.escape(data.user_id)}
              );`,

            // Student query
            `INSERT INTO ${db["base"]}.tb_student
              SET
                student_table_uuid = ${connection.escape(uuids.student)},
                user_id = ${connection.escape(uuids.user)},
                num = ${connection.escape(item.num)},
                first_name = ${connection.escape(item.first_name.trim() || "")},
                last_name = ${connection.escape(item.last_name.trim() || "")},
                student_code = ${connection.escape(item.student_code)},
                gender = ${connection.escape(lookups.gender)},
                height = ${connection.escape(item.height.trim() || "")},
                weight = ${connection.escape(item.weight.trim() || "")},
                id_card = ${connection.escape(item.id_card.trim() || "")},
                student_condition = ${connection.escape(item.student_condition)},
                start_date = ${connection.escape(convertThaiToSQLDate(item.start_date))},
                parent_table_uuid = ${connection.escape(uuids.parent3)},
                address_table_uuid = ${connection.escape(uuids.addressParent1)},
                phone_number = ${connection.escape(item.phone_number)},
                email = ${connection.escape(item.email)},
                nationality = ${connection.escape(lookups.nationality)},
                religion = ${connection.escape(item.religion.trim() || "")},
                ethnicity = ${connection.escape(item.ethnicity)},
                birthday = ${connection.escape(convertThaiToSQLDate(item.birthday))},
                student_status = 1,
year_class_table_uuid = (
                  SELECT year_class_table_uuid
                  FROM ${db["base"]}.tb_year_class
                  WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}
                    AND year_class_name = ${connection.escape(item.year_class.trim())}
                  LIMIT 1
                ),

                learning_sub_group_table_uuid = ${connection.escape(item.learning_sub_group_table_uuid)},

                classroom_table_uuid = (
                  SELECT classroom_table_uuid
                  FROM ${db["base"]}.tb_classroom
                  WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}
                    AND year_class_table_uuid = (
                      SELECT year_class_table_uuid
                      FROM ${db["base"]}.tb_year_class
                      WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}
                        AND year_class_name = ${connection.escape(item.year_class.trim() || "")}
                        LIMIT 1
                    )
                    AND classroom_name = 'ม.${getLastCharacter(item.year_class)}/${item.class_room}' 
                  LIMIT 1
                ),

                program = ${connection.escape(lookups.program)},
                school_table_uuid = ${connection.escape(data.school_table_uuid)},
                is_active = true,
                create_date = NOW(),
                create_by = ${connection.escape(data.create_by)},
                co_education_table_uuid = ${connection.escape(uuids.coEducation)},
                finance_status = ${connection.escape(lookups.studentStatus)},
                talent_table_uuid = ${connection.escape(uuids.talent)};`,

            // User query
            `INSERT INTO ${db["base"]}.tb_user 
              SET
                user_table_uuid = ${connection.escape(uuids.user)},
                username = ${connection.escape(item.id_card.trim())}, 
                password = ${connection.escape(hashedPassword)},
                role_id = 6,
                user_status = true,
                is_active = true,
                create_date = NOW(),
                create_by = ${connection.escape(data.create_by)},
                school_table_uuid = ${connection.escape(data.school_table_uuid)};`,
          ];

          // Execute all queries for this student
          for (const query of queries) {
            await new Promise((resolveQuery, rejectQuery) => {
              connection.query(query, (err) => {
                if (err) rejectQuery(err);
                else resolveQuery();
              });
            });
          }
        };

        // Process all students within a transaction
        const studentQueries = data.lec.map(executeStudentQueries);
        await Promise.all(studentQueries);

        // Commit transaction
        await new Promise((resolveCommit, rejectCommit) => {
          connection.commit((err) => {
            if (err) rejectCommit(err);
            else resolveCommit();
          });
        });

        // Resolve with success
        resolve({
          data: [],
          require: true,
        });
      } catch (err) {
        // Rollback transaction on error
        await new Promise((resolveRollback) => {
          connection.rollback(() => resolveRollback());
        });

        // Reject with detailed error
        reject({
          data: [],
          require: false,
          err: {
            code: err.code || "UNKNOWN_ERROR",
            message: err.message || "An error occurred during student insertion",
            details: err,
          },
        });
      }
    });
  });
};

function passGeneration(idCard) {
  // Implement secure password generation
  const bcrypt = require("bcrypt");
  return bcrypt.hashSync(idCard, 10);
}

Task.insertStudent = function insertStudent(data, connection) {
  return new Promise((resolve, reject) => {
    let co_education_table_uuid = uuidv4();
    let talent_table_uuid = uuidv4();
    let sql = `INSERT INTO ${db["base"]}.tb_student 
                    (
                        student_table_uuid, user_id, num, first_name, last_name, 
                        student_code, gender, height, weight, id_card, 
                        student_condition, start_date, parent_table_uuid, address_table_uuid, phone_number, 
                        email, nationality, religion, ethnicity, birthday, 
                        student_status, finance_status,year_class_table_uuid, learning_sub_group_table_uuid, classroom_table_uuid, 
                        program, school_table_uuid, is_active, create_date, create_by,co_education_table_uuid,talent_table_uuid,
                        file_name, file_type, scholarship, distance_to_school, relationship_parent, student_parent_income,
                        school_original, province_school_original
                      ) 
                    VALUES (
                        ${connection.escape(data.student_table_uuid)},
                        ${connection.escape(data.user_id)}, 
                        ${connection.escape(data.num)},
                        ${connection.escape(data.first_name)}, 
                        ${connection.escape(data.last_name)}, 
                        ${connection.escape(data.student_code)},
                        ${connection.escape(data.gender)}, 
                        ${connection.escape(data.height)}, 
                        ${connection.escape(data.weight)},
                        ${connection.escape(data.id_card)},
                        ${connection.escape(data.student_condition)}, 
                        ${connection.escape(data.start_date)}, 
                        ${connection.escape(data.parent_table_uuid)},
                        ${connection.escape(data.address_table_uuid)}, 
                        ${connection.escape(data.phone_number)}, 
                        ${connection.escape(data.email)},
                        ${connection.escape(data.nationality)}, 
                        ${connection.escape(data.religion)}, 
                        ${connection.escape(data.ethnicity)},
                        ${connection.escape(data.birthday)},
                        ${connection.escape(data.student_status)},
                        ${connection.escape(data.finance_status)},
                        ${connection.escape(data.year_class_table_uuid)},
                        ${connection.escape(data.learning_sub_group_table_uuid)},
                        ${connection.escape(data.classroom_table_uuid)},
                        ${connection.escape(data.program)}, 
                        ${connection.escape(data.school_table_uuid)},
                        true,
                        now(),
                        ${connection.escape(data.create_by)},
                        ${connection.escape(co_education_table_uuid)},
                        ${connection.escape(talent_table_uuid)},
                        ${connection.escape(data.file_name)},
                        ${connection.escape(data.file_type)},
                        ${connection.escape(data.scholarship)},
                        ${connection.escape(data.distance_to_school)},
                        ${connection.escape(data.relationship_parent)},
                        ${connection.escape(data.student_parent_income)},
                        ${connection.escape(data.school_original)},
                        ${connection.escape(data.province_school_original)}
                        );
                        
                        INSERT INTO ${db["base"]}.tb_co_education 
                        (
                            co_education_table_uuid, vision_defectiveness, heard_defectiveness, intelligence_defectiveness, physical_defectiveness,
                            learn_defectiveness, behavior_defectiveness, communicate_defectiveness, autism_defectiveness, duplicate_defectiveness,
                            school_table_uuid, create_date,create_by
                        )
                        VALUES (
                          ${connection.escape(co_education_table_uuid)}, 
                          ${connection.escape(data.vision_defectiveness)},
                          ${connection.escape(data.heard_defectiveness)},
                          ${connection.escape(data.intelligence_defectiveness)},
                          ${connection.escape(data.physical_defectiveness)},
                          ${connection.escape(data.learn_defectiveness)},
                          ${connection.escape(data.behavior_defectiveness)},
                          ${connection.escape(data.communicate_defectiveness)},
                          ${connection.escape(data.autism_defectiveness)},
                          ${connection.escape(data.duplicate_defectiveness)},
                          ${connection.escape(data.school_table_uuid)},
                          now(),
                          ${connection.escape(data.user_id)}
                          );

                          INSERT INTO ${db["base"]}.tb_talent 
                          (
                            talent_table_uuid, music, sport, communicate, art,etc,
                              school_table_uuid, create_date,create_by
                          )
                          VALUES (
                            ${connection.escape(talent_table_uuid)}, 
                            ${connection.escape(data.music)},
                            ${connection.escape(data.sport)},
                            ${connection.escape(data.communicate)},
                            ${connection.escape(data.art)},
                            ${connection.escape(data.etc)},
                            ${connection.escape(data.school_table_uuid)},
                            now(),
                            ${connection.escape(data.user_id)}
                            );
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

Task.updateStudentEnd = function updateStudentEnd(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = "";
    data.student_data.map((item) => {
      sql += `
              UPDATE ${db["base"]}.tb_student SET
                student_status_end = 1 
                WHERE student_table_uuid = ${connection.escape(item.student_table_uuid)};
          `;
    });
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: { insertId: res.insertId }, require: true });
      }
    });
  });
};

Task.updateStudentById = function updateStudentById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
            UPDATE ${db["base"]}.tb_student SET 
            user_id = ${connection.escape(data.user_id)}, 
            num = ${connection.escape(data.num)},
            first_name = ${connection.escape(data.first_name)}, 
            last_name = ${connection.escape(data.last_name)}, 
            student_code = ${connection.escape(data.student_code)},
            gender = ${connection.escape(data.gender)}, 
            height = ${connection.escape(data.height)}, 
            weight = ${connection.escape(data.weight)},
            id_card = ${connection.escape(data.id_card)},
            student_condition = ${connection.escape(data.student_condition)}, 
            start_date = ${connection.escape(data.start_date)}, 
            phone_number = ${connection.escape(data.phone_number)}, 
            email = ${connection.escape(data.email)},
            nationality = ${connection.escape(data.nationality)}, 
            religion = ${connection.escape(data.religion)}, 
            ethnicity = ${connection.escape(data.ethnicity)},
            birthday = ${connection.escape(data.birthday)},
            student_status = ${connection.escape(data.student_status)},
            finance_status = ${connection.escape(data.finance_status)},
            year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)},
            learning_sub_group_table_uuid = ${connection.escape(data.learning_sub_group_table_uuid)},
            classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)},
            program = ${connection.escape(data.program)}, 
            school_table_uuid = ${connection.escape(data.school_table_uuid)},
            file_name = ${connection.escape(data.file_name)},
            file_type = ${connection.escape(data.file_type)},
            scholarship = ${connection.escape(data.scholarship)},
            distance_to_school = ${connection.escape(data.distance_to_school)},
            relationship_parent = ${connection.escape(data.relationship_parent)},
            student_parent_income = ${connection.escape(data.student_parent_income)},
            school_original = ${connection.escape(data.school_original)},
            province_school_original = ${connection.escape(data.province_school_original)},
            update_date = now(),
            update_by = ${connection.escape(data.update_by)}
            WHERE student_table_uuid = ${connection.escape(data.student_table_uuid)};
            
            UPDATE ${db["base"]}.tb_co_education SET
            vision_defectiveness = ${connection.escape(data.vision_defectiveness)},
            heard_defectiveness = ${connection.escape(data.heard_defectiveness)},
            intelligence_defectiveness = ${connection.escape(data.intelligence_defectiveness)},
            physical_defectiveness = ${connection.escape(data.physical_defectiveness)},
            learn_defectiveness = ${connection.escape(data.learn_defectiveness)},
            behavior_defectiveness = ${connection.escape(data.behavior_defectiveness)},
            communicate_defectiveness = ${connection.escape(data.communicate_defectiveness)},
            autism_defectiveness = ${connection.escape(data.autism_defectiveness)},
            duplicate_defectiveness = ${connection.escape(data.duplicate_defectiveness)},
            school_table_uuid = ${connection.escape(data.school_table_uuid)},
            update_date = now(),
            update_by = ${connection.escape(data.update_by)}
            WHERE co_education_table_uuid = ${connection.escape(data.co_education_table_uuid)};

            UPDATE ${db["base"]}.tb_talent SET
            music = ${connection.escape(data.music)},
            sport = ${connection.escape(data.sport)},
            communicate = ${connection.escape(data.communicate)},
            art = ${connection.escape(data.art)},
            etc = ${connection.escape(data.etc)},
            update_date = now(),
            update_by = ${connection.escape(data.update_by)}
            WHERE talent_table_uuid = ${connection.escape(data.talent_table_uuid)}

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

Task.deleteStudentById = function deleteStudentById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
   
    DELETE FROM 
    ${db["base"]}.tb_address 
    WHERE 
    ref_uuid =  
      (SELECT parent_table_uuid
         FROM ${db["base"]}.tb_student  
         WHERE student_table_uuid  = ${connection.escape(data.student_table_uuid)}  )LIMIT 1 ;

    DELETE FROM ${db["base"]}.tb_talent 
      WHERE talent_table_uuid COLLATE utf8mb4_general_ci= 
      (SELECT talent_table_uuid FROM ${db["base"]}.tb_student WHERE student_table_uuid = ${connection.escape(data.student_table_uuid)});     

    DELETE FROM ${db["base"]}.tb_co_education 
      WHERE co_education_table_uuid COLLATE utf8mb4_general_ci= 
      (SELECT co_education_table_uuid FROM ${db["base"]}.tb_student WHERE student_table_uuid  = ${connection.escape(data.student_table_uuid)});     

    DELETE FROM ${db["base"]}.tb_parent 
      WHERE parent_table_uuid = 
      (SELECT parent_table_uuid FROM ${db["base"]}.tb_student WHERE student_table_uuid = ${connection.escape(data.student_table_uuid)});     

    DELETE FROM ${db["base"]}.tb_user 
      WHERE user_table_uuid = 
      (SELECT user_id FROM ${db["base"]}.tb_student WHERE student_table_uuid = ${connection.escape(data.student_table_uuid)}); 

    DELETE FROM ${db["base"]}.tb_student 
    WHERE student_table_uuid = ${connection.escape(data.student_table_uuid)};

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
