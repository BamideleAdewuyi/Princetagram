const { all } = require("@dicebear/styles");

async function getAllAvatars() {
    const allStyles = all();
    return allStyles;
}

module.exports = {
    getAllAvatars,
}