const isNumber = (value) => Number.isFinite(value);
const isNumberLike = (value) => !isNaN(value);
module.exports = {isNumber,isNumberLike};
