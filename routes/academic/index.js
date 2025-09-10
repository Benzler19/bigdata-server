module.exports = (app) => {
    require('./score.route')(app)
    require('./result-record.route')(app)
    require('./source.route')(app)
    require('./measurement-central.route')(app)
    require('./measurement.route')(app)
    require('./curriculum.route')(app)
    require('./ability-to-study.route')(app)
    require('./desired-characteristics.route')(app)
    require('./subject-structure.route')(app)
}