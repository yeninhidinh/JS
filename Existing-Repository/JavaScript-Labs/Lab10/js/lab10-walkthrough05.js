
$(function () {
  // create a new DOM element
  var img = $('<img src="images/art/thumbs/13030.jpg" >');
  // insert relative to .panel
  var panel = $('.panel');
  panel.after(img);
  // Các phương thức thay thế đã kiểm thử:
  // panel.before(img);
  // panel.append(img);
  // panel.prepend(img);
  // img.appendTo(panel);
  // img.prependTo(panel);
  // img.insertBefore(panel);
});