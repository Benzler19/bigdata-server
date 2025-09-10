const { authJwt } = require("../../middlewares")
const { SubjectTransController } = require('../../controllers')

module.exports = function (app) {

    app.post('/subject-trans/getSubjectTransBy', authJwt.verifyToken, SubjectTransController.getSubjectTransBy);
    app.post('/subject-trans/getSubjectTransById', authJwt.verifyToken, SubjectTransController.getSubjectTransById);
    app.post('/subject-trans/updateSubjectTransById', authJwt.verifyToken, SubjectTransController.updateSubjectTransById);
    app.post('/subject-trans/insertSubjectTrans', authJwt.verifyToken, SubjectTransController.insertSubjectTrans);
    app.post('/subject-trans/deleteSubjectTransById', authJwt.verifyToken, SubjectTransController.deleteSubjectTransById);
};