const element = document.querySelector(".element");

let x = 0;
let y = 0;

document.addEventListener("keydown", (e) => {
    if (e.key === "w") {
        y -= 20; // yuqoriga 20px
    }
    if (e.key === "s") {
        y += 20; // pastga 20px
    }
    if (e.key === "a") {
        x -= 20; // chapga 20px
    }
    if (e.key === "d") {
        x += 20; // o‘ngga 20px
    }

    element.style.transform = `translate(${x}px, ${y}px)`;
});


  let jumping = false;

  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && !jumping) {
      jumping = true;
      element.style.transition = "transform 0.3s ease";
      element.style.transform = "translateY(-150px)"; // yuqoriga sakrash

      setTimeout(() => {
        element.style.transform = "translateY(0px)"; // pastga qaytish
        setTimeout(() => (jumping = false), 300); // animatsiya tugaganda yana ruxsat berish
      }, 300);
    }
  });
