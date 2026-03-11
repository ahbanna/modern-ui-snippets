document.addEventListener("DOMContentLoaded", function () {
  const banner = document.getElementById("banner");
  const bannerImage = document.querySelector(".banner-animate-image");

  if (banner && bannerImage) {
    banner.addEventListener("mousemove", function (e) {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;

      bannerImage.style.transform = `translate(${x}px, ${y}px)`;
    });
  }
});
