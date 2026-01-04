var CurrentDT=new Date();
var CurrentTimeUnix = CurrentDT.getTime();
var CurrentFullYear= CurrentDT.getFullYear();
var CurrentDay = CurrentDT.getDay();
var CurrentMonth = CurrentDT.getMonth();
var CurrentDateString = CurrentDT.toDateString();
var milliseconds=CurrentDT.getMilliseconds();
var timezone = CurrentDT.getTimezoneOffset();
var utcDate = CurrentDT.getUTCDate();
var local = CurrentDT.toLocaleString();



// console.log(CurrentDT);
// console.log(CurrentTimeUnix);
// console.log(CurrentFullYear);
// console.log(CurrentDay);//[0-S,1-M,2-T,3-W,4-T,5-F,6-S]
// console.log(CurrentMonth);//SAME LIKE DAY (0-12)
// console.log(CurrentDateString);


// console.log(milliseconds);
// console.log(timezone);
// console.log(utcDate);
// console.log(local);

var someDateTime = 1668536092000;
var someRandomDate='11/11/2025';
var convertedDateTime = new Date(1668536092000);
var convetedRandom = new Date(someRandomDate);
console.log(convertedDateTime.getDate());
console.log(convertedDateTime);
console.log();