const prisma = require("../lib/prisma.js");

async function createNewUser({ avatar, username, password, profilePicture }) {
    const user = await prisma.user.create({
        data: {
            avatar: avatar,
            username: username,
            password: password,
            profilePicture: profilePicture,
        }
    });
    return user;
}

async function findUserById({ userId }) {
    const user = await prisma.user.findUnique({
        where: { id: userId }
    });
    return user;
}

async function findUserByUsername({ username }) {
    const user = await prisma.user.findFirst({
        where: { username: username },
    });
    return user;
}

module.exports = {
    createNewUser,
    findUserById,
    findUserByUsername,
};