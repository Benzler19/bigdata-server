let getCondition = (school_table_uuid) => {
  try {
    if (school_table_uuid != undefined && school_table_uuid != null && school_table_uuid != `'ecaca4ed-16f3-4985-93b6-8da669a53c7d'`) {
      let sqlCommand = "AND tb1.school_table_uuid IN (" + school_table_uuid + ")"
      return sqlCommand
    } else {
      return ""
    }
  } catch (e) {
    throw new Error(e.message)
  }
}

let getCheckConditionSchool = (check_school_table_uuid) => {
  try {
    if (check_school_table_uuid != undefined && check_school_table_uuid != null) {
      let sqlCommand = "AND tb1.school_table_uuid IN (" + check_school_table_uuid + ")"
      return sqlCommand
    } else {
      let sqlCommand = "AND tb1.school_table_uuid NOT IN ('237d16f7-d371-4040-bdbf-98efbd6969e8', 'ecaca4ed-16f3-4985-93b6-8da669a53c7d')"
      return sqlCommand
    }
  } catch (e) {
    throw new Error(e.message)
  }
}

let getCheckCondition = (check_school_table_uuid) => {
  if (check_school_table_uuid != undefined) {
      return "AND tb1.school_table_uuid IN (" + check_school_table_uuid + ")";
  } else {
      return "";
  }
};

let getCheckacAdemicYear = (check_academic_year_table_uuid) => {
  if (check_academic_year_table_uuid) {
      return "AND tb1.academic_year_table_uuid IN (" + check_academic_year_table_uuid + ")";
  } else {
      return "";
  }
};

let getCheckacYearTerm = (check_year_term) => {
  if (check_year_term) {
      return check_year_term;
  } else {
      return "";
  }
};

module.exports = {
  getCondition,
  getCheckCondition,
  getCheckacAdemicYear,
  getCheckacYearTerm,
  getCheckConditionSchool,
}
