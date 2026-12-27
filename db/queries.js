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

async function findPostById({ postId }) {
    const post = await prisma.post.findUnique({
        where: { id: postId },
        include: {
            author:  { select: { id: true, username: true, avatar: true }  }, 
            comments: { include: { author : { select : { avatar: true, username: true } } } }, 
            likes: true,
        },
    });
    return post;
}

async function findUserById({ userId }) {
    const user = await prisma.user.findUnique({
        where: { id: userId }
    });
    return user;
}

async function findLikeByIds({ authorId, postId }) {
    const like = await prisma.like.findFirst({
        where: {
            authorId: authorId,
            postId: postId,
        }
    });
    return like;
}

async function findUserByUsername({ username }) {
    const user = await prisma.user.findFirst({
        where: { username: username },
    });
    return user;
}

async function findOtherUsers({ id }) {
    const users = await prisma.user.findMany({
        where: { id : { not: id } },
        select: {
            id: true, 
            username: true,
            avatar: true,
        }
    });

    return users;
}

async function findFriends({ id }) {
    const { friendIds } = await prisma.user.findUnique({
        where: {
            id: id,
        },
        select: {
            friendIds: true,
        },
    });

    const friends = await prisma.user.findMany({
        where: {
            id: {
                in: friendIds,
            }
        }
    });

    return friends;
}

async function createNewPost({ authorId, text }) {
    const post = await prisma.post.create({
        data: {
            text: text,
            authorId: authorId,
        }
    });
    return post;
};

async function createNewComment({ postId, authorId, text }) {
    const comment = await prisma.comment.create({
        data: {
            text: text,
            authorId: authorId,
            postId: postId,
        },
        include: {
            author: { select: { id: true, username: true, avatar: true }}
        },
    });
    return comment;
};

async function createNewLike({ authorId, postId }) {
    const like = await prisma.like.create({
        data: {
            authorId: authorId,
            postId: postId,
        },
    });

    return like;
}

async function findTimeline({ userId }) {
    const user = await findUserById({ userId });
    const timeline = await prisma.post.findMany({
        where: {
            authorId: {
                in: [...user.friendIds, userId]
            }
        },
        orderBy: { postedAt: "desc" },
        include: {
            author: { select: { id: true, username: true, avatar: true } }, comments: true, likes: true,
        }
    });

    return timeline;
}

async function findPostsByAuthorId({ authorId }) {
    const user = await prisma.user.findUnique({
        where: {
            id: authorId,
        },
        select: {
            id: true, 
            username: true,
            avatar: true,
        }
    });
    const posts = await prisma.post.findMany({
        where: {
            authorId: authorId,
        },
        orderBy: {
            postedAt: "desc",
        },
        include: {
            author:  { select: { id: true, username: true, avatar: true }  }, 
            comments: true, 
            likes: true,
        },
    })

    return {
        user: user,
        posts: posts,
    }
}

async function sendFriendRequest({ senderId, receiverId }) {
    const sender = await prisma.user.update({
        where: {
            id: senderId,
        },
        data: {
            requestsSent: {
                push: receiverId,
            }
        },
        select: {
            id: true, 
            username: true,
            avatar: true,
            requestsSent: true,
            requestsReceived: true,
            friendIds: true
        }
    });

    const receiver = await prisma.user.update({
        where: {
            id: receiverId,
        },
        data: {
            requestsReceived: {
                push: senderId,
            }
        }
    });

    return {
        sender: sender,
    };
};

async function acceptFriendRequest({ senderId, receiverId }) {
    const { requestsSent } = await prisma.user.findUnique({
        where: {
            id: senderId,
        },
        select: {
            requestsSent: true
        },
    });

    const { requestsReceived } = await prisma.user.findUnique({
        where: {
            id: receiverId
        },
        select: {
            requestsReceived: true,
        },
    });

    const sender = await prisma.user.update({
        where: {
            id: senderId
        },
        data: {
            requestsSent: {
                set: requestsSent.filter((id) => id !== receiverId),
            },
            friendIds: {
                push: receiverId
            }
        },
    });

    const receiver = await prisma.user.update({
        where: {
            id: receiverId
        },
        data: {
            requestsReceived: {
                set: requestsReceived.filter((id) => id !== senderId),
            },
            friendIds: {
                push: senderId
            }
        },
        select: {
            id: true, 
            username: true,
            avatar: true,
            requestsSent: true,
            requestsReceived: true,
            friendIds: true,
        },
    });

    return {
        receiver: receiver,
    }
}

async function cancelFriendRequest({ senderId, receiverId }) {
    const { requestsSent } = await prisma.user.findUnique({
        where: {
            id: senderId,
        },
        select: {
            requestsSent: true
        },
    });

    const { requestsReceived } = await prisma.user.findUnique({
        where: {
            id: receiverId
        },
        select: {
            requestsReceived: true,
        },
    });

    const sender = await prisma.user.update({
        where: {
            id: senderId
        },
        data: {
            requestsSent: {
                set: requestsSent.filter((id) => id !== receiverId),
            },
        },
        select: {
            id: true, 
            username: true,
            avatar: true,
            requestsSent: true,
            requestsReceived: true,
            friendIds: true,
        },
    });

    const receiver = await prisma.user.update({
        where: {
            id: receiverId
        },
        data: {
            requestsReceived: {
                set: requestsReceived.filter((id) => id !== senderId),
            },
        },
        select: {
            id: true, 
            username: true,
            avatar: true,
            requestsSent: true,
            requestsReceived: true,
            friendIds: true,
        },
    });

    return {
        sender: sender,
        receiver: receiver,
    }
}

async function deleteLike({ authorId, postId }) {
    const deletedLike = await prisma.like.delete({
        where: {
            authorId: authorId,
            postId: postId,
        },
    });
}

async function deleteFriend({ userId, friendId }) {
    const { friendIds: userFriends } = await prisma.user.findUnique({
        where: {
            id: userId,
        },
        select: {
            friendIds: true
        },
    });

    const { friendIds: friendFriends } = await prisma.user.findUnique({
        where: {
            id: friendId,
        },
        select: {
            friendIds: true
        },
    });

    const user = await prisma.user.update({
        where: {
            id: userId,
        },
        data: {
            friendIds: {
                set: userFriends.filter((id) => id != friendId),
            },
        },
        select: {
            id: true, 
            username: true,
            avatar: true,
            requestsSent: true,
            requestsReceived: true,
            friendIds: true,
        },
    });

    const friend = await prisma.user.update({
        where: {
            id: friendId,
        },
        data: {
            friendIds: {
                set: friendFriends.filter((id) => id != userId),
            },
        },
        select: {
            id: true, 
            username: true,
            avatar: true,
            requestsSent: true,
            requestsReceived: true,
            friendIds: true,
        },
    });

    return user;
}

module.exports = {
    createNewUser,
    findUserById,
    findLikeByIds,
    findUserByUsername,
    createNewPost,
    findTimeline,
    findPostsByAuthorId,
    findOtherUsers,
    sendFriendRequest,
    acceptFriendRequest,
    cancelFriendRequest,
    deleteFriend,
    findFriends,
    findPostById,
    createNewComment,
    createNewLike,
    deleteLike,
};