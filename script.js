function validateRegisterForm() {
  let name = document.getElementById('name').value.trim();
  let gender = document.getElementById('gender').value;
  let email = document.getElementById('email').value.trim();
  let pass = document.getElementById('password').value;
  let confirm = document.getElementById('confirm').value;

  if (!name || !gender || !email || !pass || !confirm) {
    alert("Please fill out all fields.");
    return false;
  }

  if (pass.length < 6) {
    alert("Password must be at least 6 characters.");
    return false;
  }
  
  if (!email.includes('@') || !email.includes('.') || email.indexOf('.') < email.indexOf('@')) {
    alert("Please enter a valid email (must contain '@' and '.' after '@').");
    return false;
  }

  if (pass !== confirm) {
    alert("Passwords do not match.");
    return false;
  }

  alert("Registration Successful!");
  return true;
}

/*Slider*/
  let currentSlide = 0;

  function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const slider = document.getElementById('slider');

    if (index < 0) {
      currentSlide = slides.length - 1;
    } else if (index >= slides.length) {
      currentSlide = 0;
    } else {
      currentSlide = index;
    }

    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  setInterval(() => {
    nextSlide();
  }, 3000);

  window.onload = () => {
    showSlide(currentSlide);
  };