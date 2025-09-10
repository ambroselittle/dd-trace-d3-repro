const { format } = require("d3-format");

const siFormat = format(".4~s");

console.log("Testing d3-format SI formatting:");
console.log("1200 ->", siFormat(1200));
console.log("1243200 ->", siFormat(1243200));
console.log("1240000000 ->", siFormat(1240000000));
