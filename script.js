const heading = document.getElementById('myHeading');
const list = document.getElementById('mylist');
heading.addEventListener('click',() => {
  if (list.style.display==='none'){
    list.style.display = 'flex';
  }
  else{
    list.style.display = 'none'
  }
  heading.classList.toggle('active');
  list.classList.toggle('active');
});