const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {
    box.addEventListener("mousemove", (e) => {
        const rect = box.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = (y / rect.height - 0.5) * -12;
        const rotateY = (x / rect.width - 0.5) * 12;

        box.style.transform = `
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `;

        box.style.setProperty("--x", `${(x / rect.width) * 100}%`);
        box.style.setProperty("--y", `${(y / rect.height) * 100}%`);
    });

    box.addEventListener("mouseleave", () => {
        box.style.transform = "rotateX(0) rotateY(0)";
    });

    box.addEventListener("click", () => {
        boxes.forEach((b) => b.classList.remove("active"));
        box.classList.add("active");
    });
});
