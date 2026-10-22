const prisma = require("../lib/prisma.js");

async function createNewUser({ username, password, profilePicture }) {
    const user = await prisma.user.create({
        data: {
            username: username,
            password: password,
            profilePicture: profilePicture,
        }
    });
    return user;
}

module.exports = {
    createNewUser,
};