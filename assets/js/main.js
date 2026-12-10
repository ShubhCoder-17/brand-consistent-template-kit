$(function(){
  $('.menu-toggle').on('click',function(){const open=$(this).attr('aria-expanded')==='true';$(this).attr('aria-expanded',String(!open));$('#primary-nav').toggleClass('is-open',!open);});
  $('[data-tabs] [role="tab"]').on('click',function(){const $root=$(this).closest('[data-tabs]'),id=$(this).attr('aria-controls');$root.find('[role="tab"]').attr({'aria-selected':'false',tabindex:'-1'});$(this).attr({'aria-selected':'true',tabindex:'0'});$root.find('[role="tabpanel"]').prop('hidden',true);$('#'+id).prop('hidden',false);});
  $('[data-accordion-trigger]').on('click',function(){const open=$(this).attr('aria-expanded')==='true';$(this).attr('aria-expanded',String(!open));$('#'+$(this).attr('aria-controls')).prop('hidden',open);});
  $('[data-carousel-prev],[data-carousel-next]').on('click',function(){const track=$($(this).data('target')).get(0),dir=$(this).is('[data-carousel-next]')?1:-1;track.scrollBy({left:dir*track.clientWidth*.85,behavior:'smooth'});});
});
