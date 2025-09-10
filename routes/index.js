module.exports = (app) => {
    require('./base')(app)
    require('./master-data')(app)
    require('./attachment')(app)
    require('./upload')(app)
    require('./genarate-uuid')(app)
    require('./academic')(app)
    require('./export-evidence')(app)
    require('./nrru')(app)


}