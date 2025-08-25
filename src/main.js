     const sideMenu = document.getElementById('sideMenu');
  function openMenu() {
    sideMenu.classList.remove('-right-64');
    sideMenu.classList.add('right-0');
  }
  function closeMenu() {
    sideMenu.classList.add('-right-64');
    sideMenu.classList.remove('right-0');
  }



    let scrollbar = document.querySelector('.gallery');
    let backBtn = document.getElementById('backBtn');
    let nextBtn = document.getElementById('nextBtn');

    const body = document.body;
    const darkBtn = document.getElementById("dark");
    const lightBtn = document.getElementById("light");

    function toggleTheme() {
      if (body.classList.contains("dark")) {
      
        
        body.classList.remove("dark");
        lightBtn.classList.add("hidden");
        darkBtn.classList.remove("hidden");
      } else {


        body.classList.add("dark");
        darkBtn.classList.add("hidden");
        lightBtn.classList.remove("hidden");
      }
    }