document.addEventListener('DOMContentLoaded', function(){
  const movies = document.querySelectorAll('.movie');

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    })
  },{threshold:0.15});

  movies.forEach(m=>io.observe(m));

  // Smooth scrolling handled by CSS, but ensure nav links offset is respected on older browsers
  document.querySelectorAll('.nav a').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if(!target) return;
      const rect = target.getBoundingClientRect();
      const offset = rect.top + window.scrollY - 100; // account for fixed brand
      window.scrollTo({top: offset, behavior: 'smooth'});
    })
  });
});
