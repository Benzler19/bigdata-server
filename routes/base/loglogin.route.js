const { UserController } = require('../../controllers');

module.exports = function (app) {
    app.post('/loglogin/getLogLoginBy', UserController.getLogLoginBy);
    app.post('/loglogin/insertLogLogin', UserController.insertLogLogin);
};
