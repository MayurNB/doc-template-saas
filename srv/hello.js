module.exports = (srv) => {
    srv.on('hello', req => `Hello ${req.data.to} from SAP CAP!`)
}
