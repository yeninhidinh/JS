var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");
daysOfWeek.push("Sat");
daysOfWeek.unshift("Sun");

document.write("<table border=1>");
document.write("<tr>");
for (var i = 0; i < daysOfWeek.length; i++) {
  var day = daysOfWeek[i];
  if (day.length > 3) {
    day = "<em>" + day + "</em>";
  }
  document.write("<th>" + day + "</th>");
}
document.write("</tr>");

var dayNum = 1;
for (var row = 0; row < 5; row++) {
  document.write("<tr>");
  for (var col = 0; col < 7; col++) {
    if (dayNum <= 30) {
      document.write("<td>" + dayNum + "</td>");
      dayNum++;
    } else {
      document.write("<td>&nbsp;</td>");
    }
  }
  document.write("</tr>");
}
document.write("</table>");