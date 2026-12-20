const db = require("../db/queries");
const { validationResult, matchedData } = require("express-validator");
const validateUser = require("../validators/userValidator");
const bcrypt = require("bcryptjs");

function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

async function userByIdGet(req, res) {
    const userId = Number(req.params.userId);
    const user = await db.findUserById({ userId });
    if (user.id == userId) {
      res.json({ user: user });
    } else {
      res.json({ msg: "Not authorised" });
    }
}

async function userByUserNameGet(req, res) {
  const username = req.params.username;
  const user = await db.findUserByUsername({ username });
  res.json({ user: user });
}

const newUserPost = [
  validateUser,
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }
    
    const { selectedAvatar, username, password, profilePicture } = matchedData(req);
    const hashedPassword = await bcrypt.hash(password, 10);
    
    await db.createNewUser({ avatar: selectedAvatar, username, password: hashedPassword, profilePicture });
    return res.status(201).json({
      msg: "User created successfully"
    });
  })
];

async function otherUsersGet(req, res) {
  const id = Number(req.user.id);
  const users = await db.findOtherUsers({ id });
  return res.json(
    { users: users },
  );
};

async function friendsGet(req, res) {
  const id = Number(req.user.id);
  const friends = await db.findFriends({ id });
  return res.json(
    { friends: friends }
  );
};

async function friendRequestPost(req, res) {
  const senderId = Number(req.user.id);
  const receiverId = Number(req.body.receiverId);

  const sender = await db.findUserById({ userId: senderId});
  const receiver = await db.findUserById({ userId: receiverId});

  if (sender.requestsSent.includes(receiverId) || receiver.requestsReceived.includes(senderId)) {
    return res.status(400).json({
        errors: ["Could not send request"],
      });
  };

  const newRequest = await db.sendFriendRequest({ senderId, receiverId });
  return res.json(
    { newRequest: newRequest },
  );
}

async function acceptRequestPost(req, res) {
  const receiverId = Number(req.user.id);
  const senderId = Number(req.body.senderId);

  const sender = await db.findUserById({ userId: senderId});
  const receiver = await db.findUserById({ userId: receiverId});

  if (!sender.requestsSent.includes(receiverId) || !receiver.requestsReceived.includes(senderId)) {
    return res.status(400).json({
        errors: ["Could not accept request"],
      });
  };

  const newFriend = await db.acceptFriendRequest({ senderId, receiverId });
  return res.json(
    { newFriend: newFriend },
  );
}

async function declineRequestPost(req, res) {
  const receiverId = Number(req.user.id);
  const senderId = Number(req.body.senderId);

  const sender = await db.findUserById({ userId: senderId});
  const receiver = await db.findUserById({ userId: receiverId});
  
  if (!sender.requestsSent.includes(receiverId) || !receiver.requestsReceived.includes(senderId)) {
    return res.status(400).json({
        errors: ["Could not decline request"],
      });
  };

  const declinedRequest = await db.cancelFriendRequest({ senderId, receiverId });
  return res.json(
    { declinedRequest: declinedRequest.receiver },
  );
};

async function cancelRequestPost(req, res) {
  const receiverId = Number(req.body.receiverId);
  const senderId = Number(req.user.id);

  const sender = await db.findUserById({ userId: senderId});
  const receiver = await db.findUserById({ userId: receiverId});
  
  if (!sender.requestsSent.includes(receiverId) || !receiver.requestsReceived.includes(senderId)) {
    return res.status(400).json({
        errors: ["Could not cancel request"],
      });
  };

  const cancelledRequest = await db.cancelFriendRequest({ senderId, receiverId });
  return res.json(
    { cancelledRequest: cancelledRequest.sender },
  );
};

async function deleteFriendPost(req, res) {
  const userId = Number(req.user.id);
  const friendId = Number(req.body.friendId);

  const user = await db.findUserById({ userId });
  const friend = await db.findUserById({ userId: friendId });

  if (!user.friendIds.includes(friendId) || !friend.friendIds.includes(userId)) {
    return res.status(400).json({
        errors: ["Could not delete friend"],
      });
  };

  const deletedFriend = await db.deleteFriend({ userId, friendId });
  return res.json(
    { deletedFriend: deletedFriend },
  );
};

module.exports = {
    userByIdGet,
    userByUserNameGet,
    otherUsersGet,
    friendsGet,
    newUserPost,
    friendRequestPost,
    acceptRequestPost,
    declineRequestPost,
    cancelRequestPost,
    deleteFriendPost,
};