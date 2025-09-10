const { authJwt } = require("../../middlewares");
const { AcademicYearController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/academic-year/getAcademicYearBy', AcademicYearController.getAcademicYearBy);
    app.post('/academic-year/getAcademicYearById',  AcademicYearController.getAcademicYearById);
    app.post('/academic-year/insertAcademicYear', AcademicYearController.insertAcademicYear);
    app.post('/academic-year/updateAcademicYearById',  AcademicYearController.updateAcademicYearById);
    app.post('/academic-year/deleteAcademicYearById', AcademicYearController.deleteAcademicYearById);
    // ... Add more routes as needed
};
