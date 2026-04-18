
var config = {
    db: {
        options: {
            db: {native_parser: true},
            server: {poolSize: 5},
//  replset: { rs_name: 'myReplicaSetName' },
//  user: 'admin',
//  pass: '123456'
        },
  uri: process.env.MONGO_URL || 'mongodb+srv://hamadomar732_db_user:Z5KmnPf1BfHO1lgD@cluster0.3hzihkr.mongodb.net/vuechess?appName=Cluster0'  },
    porthttp: process.env.PORT || 3311,
    multicore: false,
    https: true,
    debug: false
}
module.exports = config;