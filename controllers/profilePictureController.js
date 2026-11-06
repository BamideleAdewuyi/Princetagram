function allStylesGet(req, res) {
    const allStyles = ["lorelei", "bottts", "constellation", "planets", "patchwork"];
    res.json({ allStyles: allStyles });
}

module.exports = {
    allStylesGet,
}