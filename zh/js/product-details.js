document.querySelectorAll('.description-title > span').forEach(span => {
  span.addEventListener('click', (event) => {
    document.querySelectorAll('.description-title > span').forEach(title => title.classList.remove('active'));
    document.querySelectorAll('.description-content > section').forEach(content => content.classList.add('d-none'));
    event.target.classList.add('active');
    document.querySelector('#'+event.target.dataset.target).classList.remove('d-none');
  })
});