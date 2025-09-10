// routes/base/geographies.route.js

const { authJwt } = require("../../middlewares");
const { GradeController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions
    
    app.post('/grade/getGradeBy',  GradeController.getGradeBy);
    app.post('/grade/getGradeStudentClassBy',  GradeController.getGradeStudentClassBy);
    app.post('/grade/getGradeSubjectBy',  GradeController.getGradeSubjectBy);
    app.post('/grade/getGradeById',  GradeController.getGradeById);
    app.post('/grade/insertGrade',  GradeController.insertGrade);
    app.post('/grade/updateGradeById', GradeController.updateGradeById);
    app.post('/grade/deleteGradeById',  GradeController.deleteGradeById);
    // ... Add more routes as needed
};
