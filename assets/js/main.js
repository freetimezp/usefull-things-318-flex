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
            translateZ(10px)
        `;

        box.style.setProperty("--x", `${(x / rect.width) * 100}%`);
        box.style.setProperty("--y", `${(y / rect.height) * 100}%`);

        const shadowX = (x / rect.width - 0.5) * 30;
        const shadowY = (y / rect.height - 0.5) * 30;

        box.style.transform = `
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateZ(12px)
        `;

        box.style.boxShadow = `
            ${-shadowX}px ${shadowY}px 50px rgba(0,0,0,0.45),
            0 0 60px rgba(255,255,255,0.2)
        `;

        box.style.backdropFilter = "blur(22px) saturate(180%)";
    });

    box.addEventListener("mouseleave", () => {
        box.style.transform = "rotateX(0) rotateY(0)";
        box.style.backdropFilter = "";
    });

    box.addEventListener("click", () => {
        boxes.forEach((b) => b.classList.remove("active"));
        box.classList.add("active");
    });
});
