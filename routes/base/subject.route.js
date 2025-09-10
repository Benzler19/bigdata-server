const { authJwt } = require("../../middlewares");
const { SubjectController } = require('../../controllers');

module.exports = function (app) {

    app.post('/subject/getSubjectBy', authJwt.verifyToken, SubjectController.getSubjectBy);
    app.post('/subject/getSubjectById', authJwt.verifyToken, SubjectController.getSubjectById);
    app.post('/subject/insertSubject', authJwt.verifyToken, SubjectController.insertSubject);
    app.post('/subject/insertUploadSubject', authJwt.verifyToken, SubjectController.insertUploadSubject);
    app.post('/subject/updateSubjectById', authJwt.verifyToken, SubjectController.updateSubjectById);
    app.post('/subject/deleteSubjectById', authJwt.verifyToken, SubjectController.deleteSubjectById);
};
