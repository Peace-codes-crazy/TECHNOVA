// Mobile navigation menu
const menuButton = document.querySelector('.menu-btn');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', function () {
    navigation.classList.toggle('open');
  });
}
