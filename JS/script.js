$(document).ready(function(){
  $("#ham-burger").click(function(){
    if ($(window).width() < 925) {
    
      $(".mini-nav-bar").slideToggle("fast");
    }
  });
  $(window).resize(function() {
    if ($(window).width() > 925) {
      $(".mini-nav-bar").slideUp(0);
    }
  });
});