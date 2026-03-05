import $store from './store.js';
window.$store = $store;
window.$components = {};

// include html function, 暫未添加多個style, script tag 支援；
document.addEventListener("DOMContentLoaded", function(){
  let includes = document.getElementsByTagName('include');
  let assestSet = new Set();
  for(var i=0; i<includes.length; i++){
    let include = includes[i];
    if(include.getAttribute('id')){
      $components[include.getAttribute('id')] = {
        dataset: JSON.parse(JSON.stringify(include.dataset))
      }
    }
    let src = includes[i].attributes.src.value;
    load_file(src, function(text){
      // create HTML
      let html = text.match(/<template*>(.*)<\/template*>/is);
      if(html) include.insertAdjacentHTML('afterend', html[1].trim());
      if(!assestSet.has(src)){
        // create style
        let style = text.match(/<style*>(.*)<\/style*>/is);
        if(style){
          let domStyle = document.createElement('style');
          domStyle.textContent = style[1].trim();
          document.head.appendChild(domStyle);
        }
        // create script
        let script = text.match(/<script*>(.*)<\/script*>/is);
        if(script){
          let domScript = document.createElement('script');
          domScript.textContent = script[1].trim();
          document.body.appendChild(domScript); 
          assestSet.add(src);
        }
      }
      // remove includes tag
      include.remove();
    });
  }
  function load_file(filename, callback) {
    fetch(filename).then(response => response.text()).then(text => callback(text));
  }
});

// scrollreveal animate 
let observeAnimate = (wrapper) => {
  // animate on visible
  const observer = new IntersectionObserver(wrapperContainer => {
    wrapperContainer.forEach(container => {
      const elements = container.target.querySelectorAll('.animate__animated');
      elements.forEach(element => {
        let animationName = element.dataset.animation;
        if (container.isIntersecting) {
        element.classList.add(animationName);
        return; // exit
        }
        // if not intersecting, remove the class!
        element.classList.remove(animationName);
      })
    });
  });

  observer.observe(document.querySelector(wrapper));
}