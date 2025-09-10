const { AcademicYearService } = require('../../services');

const AcademicYear = function (academic_Year) {
    this.academic_Year = academic_Year.academic_Year;
}

AcademicYear.getAcademicYearBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AcademicYearService.getAcademicYearBy(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});


AcademicYear.getAcademicYearById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await AcademicYearService.getAcademicYearById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

AcademicYear.insertAcademicYear = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AcademicYearService.insertAcademicYear(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

AcademicYear.updateAcademicYearById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AcademicYearService.updateAcademicYearById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

AcademicYear.deleteAcademicYearById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await AcademicYearService.deleteAcademicYearById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = AcademicYear;
