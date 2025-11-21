import * as service from '../office-service.js'

async function createOffice(req, res) {
    const newOffice = await service.create(res.body)
    res.json(newOffice)
}

module.exports= {createOffice}