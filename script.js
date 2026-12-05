const flakeCanvas = document.getElementById("flakeCanvas");
const ctx = flakeCanvas.getContext("2d");
const colorInput = document.getElementById("color");
const sizeInput = document.getElementById("size");
const complexityInput = document.getElementById("complexity");
const thicknessInput = document.getElementById("thickness");
const glowInput = document.getElementById("glow");
const sizeValue = document.getElementById("sizeValue");
const complexityValue = document.getElementById("complexityValue");
const thicknessValue = document.getElementById("thicknessValue");
const notification = document.getElementById("notification");
let notificationTimer;
function showNotification(message) {
    notification.textContent = message;
    notification.classList.add("show");
    clearTimeout(notificationTimer);
    notificationTimer = setTimeout(function() {
        notification.classList.remove("show");
    }, 2500);
}
function drawSnowflake() {
    ctx.clearRect(0, 0, flakeCanvas.width, flakeCanvas.height);
    const color = colorInput.value;
    const size = Number(sizeInput.value);
    const complexity = Number(complexityInput.value);
    const thickness = Number(thicknessInput.value);
    const glow = glowInput.checked;
    ctx.save();
    ctx.translate(250, 250);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = thickness;
    ctx.lineCap = "round";
    if (glow) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 20;
    } else {
        ctx.shadowBlur = 0;
    }
    for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((Math.PI / 3) * i);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -size);
        ctx.stroke();
        for (let j = 1; j <= complexity; j++) {
            let position = -size * (j / (complexity + 1));
            ctx.beginPath();
            ctx.moveTo(0, position);
            ctx.lineTo(-size * 0.18, position + size * 0.15);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, position);
            ctx.lineTo(size * 0.18, position + size * 0.15);
            ctx.stroke();
        }
        ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}
function updateValues() {
    sizeValue.textContent = sizeInput.value;
    complexityValue.textContent = complexityInput.value;
    thicknessValue.textContent = thicknessInput.value;
    drawSnowflake();
}
colorInput.addEventListener("input", updateValues);
sizeInput.addEventListener("input", updateValues);
complexityInput.addEventListener("input", updateValues);
thicknessInput.addEventListener("input", updateValues);
glowInput.addEventListener("change", updateValues);
document.getElementById("generateButton").addEventListener("click", function() {
    drawSnowflake();
    showNotification("Snowflake generated!");
});
document.getElementById("randomButton").addEventListener("click", function() {
    const colors = ["#ffffff", "#9be7ff", "#b9a7ff", "#ffb7d5", "#a5ffcf", "#ffe6a7"];
    colorInput.value = colors[Math.floor(Math.random() * colors.length)];
    sizeInput.value = Math.floor(Math.random() * 141) + 80;
    complexityInput.value = Math.floor(Math.random() * 6) + 1;
    thicknessInput.value = Math.floor(Math.random() * 6) + 1;
    glowInput.checked = Math.random() > 0.5;
    updateValues();
    showNotification("Random snowflake created!");
});
document.getElementById("resetButton").addEventListener("click", function() {
    colorInput.value = "#ffffff";
    sizeInput.value = 180;
    complexityInput.value = 3;
    thicknessInput.value = 2;
    glowInput.checked = false;
    updateValues();
    showNotification("Settings reset!");
});
document.getElementById("saveButton").addEventListener("click", function() {
    try {
        const image = flakeCanvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = image;
        link.download = "snowflake.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showNotification("PNG downloaded successfully!");
    } catch (error) {
        showNotification("Could not download the snowflake!");
    }
});
document.getElementById("galleryButton").addEventListener("click", function() {
    try {
        const image = flakeCanvas.toDataURL("image/png");
        let snowflakes = JSON.parse(localStorage.getItem("snowflakes") || "[]");
        if (!Array.isArray(snowflakes)) {
            snowflakes = [];
        }
        snowflakes.push(image);
        localStorage.setItem("snowflakes", JSON.stringify(snowflakes));
        showGallery();
        showNotification("Snowflake saved to gallery!");
    } catch (error) {
        showNotification("Could not save! Browser storage may be full.");
    }
});
function showGallery() {
    const gallery = document.getElementById("gallery");
    gallery.innerHTML = "";
    let snowflakes = [];
    try {
        snowflakes = JSON.parse(localStorage.getItem("snowflakes") || "[]");
        if (!Array.isArray(snowflakes)) {
            snowflakes = [];
        }
    } catch (error) {
        snowflakes = [];
    }
    if (snowflakes.length === 0) {
        gallery.innerHTML = '<p class="empty-gallery">Your gallery is empty. Save a snowflake to see it here!</p>';
        return;
    }
    snowflakes.forEach(function(snowflake, index) {
        const item = document.createElement("div");
        item.className = "gallery-item";
        const image = document.createElement("img");
        image.src = snowflake;
        image.alt = "Saved snowflake " + (index + 1);
        const name = document.createElement("p");
        name.textContent = "Snowflake " + (index + 1);
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function() {
            try {
                let savedSnowflakes = JSON.parse(localStorage.getItem("snowflakes") || "[]");
                savedSnowflakes.splice(index, 1);
                localStorage.setItem("snowflakes", JSON.stringify(savedSnowflakes));
                showGallery();
                showNotification("Snowflake deleted!");
            } catch (error) {
                showNotification("Could not delete snowflake!");
            }
        });
        item.appendChild(image);
        item.appendChild(name);
        item.appendChild(deleteButton);
        gallery.appendChild(item);
    });
}
updateValues();
showGallery();
const snowCanvas = document.getElementById("snowCanvas");
const snowCtx = snowCanvas.getContext("2d");
let snowflakes = [];
let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function resizeSnow() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
    snowflakes = [];
    for (let i = 0; i < 100; i++) {
        snowflakes.push({
            x: Math.random() * snowCanvas.width,
            y: Math.random() * snowCanvas.height,
            size: Math.random() * 3 + 1,
            speed: Math.random() * 1 + 0.3
        });
    }
}
function snowfall() {
    snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    snowCtx.fillStyle = "rgba(255, 255, 255, 0.7)";
    for (let i = 0; i < snowflakes.length; i++) {
        let flake = snowflakes[i];
        snowCtx.beginPath();
        snowCtx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
        snowCtx.fill();
        if (!reducedMotion) {
            flake.y += flake.speed;
            if (flake.y > snowCanvas.height) {
                flake.y = 0;
                flake.x = Math.random() * snowCanvas.width;
            }
        }
    }
    if (!reducedMotion) {
        requestAnimationFrame(snowfall);
    }
}
resizeSnow();
snowfall();
window.addEventListener("resize", function() {
    resizeSnow();
});
window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", function(event) {
    reducedMotion = event.matches;
    if (reducedMotion) {
        snowfall();
    } else {
        snowfall();
    }
});