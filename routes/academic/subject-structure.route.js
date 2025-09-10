// routes/base/AcaCenBasic.route.js

const { authJwt } = require("../../middlewares");
const { SubjectStructureController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/subject-structure/getSubjectStructureBy', authJwt.verifyToken, SubjectStructureController.getSubjectStructureBy);
    app.post('/subject-structure/getSubjectStructureById', authJwt.verifyToken, SubjectStructureController.getSubjectStructureById);
    app.post('/subject-structure/insertSubjectStructure', authJwt.verifyToken, SubjectStructureController.insertSubjectStructure);
    app.post('/subject-structure/updateSubjectStructureById', authJwt.verifyToken, SubjectStructureController.updateSubjectStructureById);
    app.post('/subject-structure/deleteSubjectStructureById', authJwt.verifyToken, SubjectStructureController.deleteSubjectStructureById);
    // ... Add more routes as needed
};
