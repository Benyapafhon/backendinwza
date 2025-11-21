import ShortUniqueId from "short-unique-id";
import * as repo from "./office-repo";

const uid = new ShortUniqueId({length: 10})

async function create(office) {
    office.officeCode = uid.rnd()
    const newOffice = await repo.create(office);
    return newOffice
}

module.exports = {create}