const { all } = require("@dicebear/styles");

function allStylesGet(req, res) {
    const allStyles = all();
    res.json({ allStyles: allStyles });
}

module.exports = {
    allStylesGet,
}