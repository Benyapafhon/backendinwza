import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient()

export async function create(office) {
    const newOffice = await await prisma.office.create(
        {data : office}
    )
    return newOffice
}