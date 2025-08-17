$(document).ready(function () {
  // Sticky header
  $(window).scroll(function () {
    if ($(this).scrollTop() > 1) {
      $(".header-area").addClass("sticky");
    } else {
      $(".header-area").removeClass("sticky");
    }
    updateActiveSection();
  });

  // Smooth scrolling and active class toggle
  $(".header ul li a").click(function (e) {
    e.preventDefault();
    var target = $(this).attr("href");
    if ($(target).hasClass("active-section")) return;
    var offset = target === "#home" ? 0 : $(target).offset().top - 40;
    $("html, body").animate({ scrollTop: offset }, 500);
    $(".header ul li a").removeClass("active");
    $(this).addClass("active");
  });

  // ScrollReveal Animation
  ScrollReveal({ distance: "100px", duration: 2000, delay: 200 });
  ScrollReveal().reveal(".header a, .profile-photo, .about-content, .education", { origin: "left" });
  ScrollReveal().reveal(".header ul, .profile-text, .about-skills, .internship", { origin: "right" });
  ScrollReveal().reveal(".project-title, .contact-title", { origin: "top" });
  ScrollReveal().reveal(".projects, .contact", { origin: "bottom" });

  // Initialize EmailJS
  emailjs.init("your_public_key"); // Replace with your EmailJS public key

  // Contact form submission to EmailJS
  const form = document.forms["submitToEmail"];
  const msg = document.getElementById("msg");
  const sendButton = form.querySelector("button[type='submit']");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendButton.disabled = true;

    emailjs
      .sendForm("your_service_id", "your_template_id", form)
      .then(
        (response) => {
          msg.innerHTML = "Message sent successfully!";
          setTimeout(() => {
            msg.innerHTML = "";
          }, 5000);
          form.reset();
          sendButton.disabled = false;
        },
        (error) => {
          console.error("Error!", error);
          msg.innerHTML = "Failed to send message!";
          sendButton.disabled = false;
        }
      );
  });
});

function updateActiveSection() {
  var scrollPosition = $(window).scrollTop();
  if (scrollPosition === 0) {
    $(".header ul li a").removeClass("active");
    $(".header ul li a[href='#home']").addClass("active");
    return;
  }
  $("section").each(function () {
    var target = $(this).attr("id");
    var offset = $(this).offset().top;
    var height = $(this).outerHeight();
    if (scrollPosition >= offset - 40 && scrollPosition < offset + height - 40) {
      $(".header ul li a").removeClass("active");
      $(".header ul li a[href='#" + target + "']").addClass("active");
    }
  });
}