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

async function createNewPost({ authorId, text }) {
    const post = await prisma.post.create({
        data: {
            text: text,
            authorId: authorId,
        }
    });
    return post;
}

async function findPostById({ postId, userId }) {
    const user = await findUserById({ userId });
    const post = await prisma.post.findUnique({
        where: { id: postId }
    });

    if (post) {
        if (user.friendIds.includes(post.authorId) || post.authorId == userId) {
            return post
        }
    } else {
        return
    }
}

module.exports = {
    createNewUser,
    findUserById,
    findUserByUsername,
    createNewPost,
};