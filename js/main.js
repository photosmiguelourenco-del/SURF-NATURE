// ====== ATUALIZAR ANO NO FOOTER ======
document.addEventListener("DOMContentLoaded", function() {
    const yearElement = document.getElementById("year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});

// ====== MENU MOBILE ======
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });

    // Fechar menu ao clicar num link (em mobile)
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
        });
    });
}

// ====== SCROLL SUAVE (apenas para links internos #) ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href").slice(1);
        const target = document.getElementById(targetId);
        if (target) {
            e.preventDefault();
            const headerOffset = 70;
            const elementPosition = target.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - headerOffset;
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});

// ====== LIGHTBOX - GALERIA DE FOTOS ======
const galleryImages = [
    {
        src: "images/image_7.jpg",
        label: "Beach Portrait"
    },
    {
        src: "images/image_1.jpg",
        label: "Surf Session"
    },
    {
        src: "images/image_2.jpg",
        label: "Wave Riding"
    },
    {
        src: "images/image_3.jpg",
        label: "Power Turn"
    },
    {
        src: "images/DSC06803-Editar.jpg",
        label: "After Session"
    },
    {
        src: "images/DSC03183.jpg",
        label: "Air Time"
    },
    {
        src: "images/DSC03283.jpg",
        label: "Golden Sunset"
    },
    {
        src: "images/DSC03260.jpg",
        label: "Beach Portrait"
    },
    {
        src: "https://images.pexels.com/photos/2317711/pexels-photo-2317711.jpeg?auto=compress&cs=tinysrgb&w=1600",
        label: "Coastal Cliffs"
    }
];

let currentImageIndex = 0;

function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxInfo = document.getElementById("lightboxInfo");
    
    if (lightbox && lightboxImage && lightboxInfo) {
        lightboxImage.src = galleryImages[index].src;
        lightboxImage.classList.remove("zoomed");
        lightboxInfo.textContent = `${galleryImages[index].label} • ${index + 1} / ${galleryImages.length}`;
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeLightbox(event) {
    if (event.target.id === "lightbox" || event.target.classList.contains("lightbox-close")) {
        event.stopPropagation();
        const lightbox = document.getElementById("lightbox");
        if (lightbox) {
            lightbox.classList.remove("active");
            document.body.style.overflow = "";
        }
    }
}

function navigateLightbox(direction, event) {
    event.stopPropagation();
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    } else if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
    }
    
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxInfo = document.getElementById("lightboxInfo");
    
    if (lightboxImage && lightboxInfo) {
        lightboxImage.classList.remove("zoomed");
        lightboxImage.src = galleryImages[currentImageIndex].src;
        lightboxInfo.textContent = `${galleryImages[currentImageIndex].label} • ${currentImageIndex + 1} / ${galleryImages.length}`;
    }
}

// Zoom na imagem do lightbox
document.addEventListener("DOMContentLoaded", () => {
    const lightboxImage = document.getElementById("lightboxImage");
    
    if (lightboxImage) {
        lightboxImage.addEventListener("click", (e) => {
            e.stopPropagation();
            lightboxImage.classList.toggle("zoomed");
        });
    }
});

// Navegação com teclado
document.addEventListener("keydown", (e) => {
    const lightbox = document.getElementById("lightbox");
    if (lightbox && lightbox.classList.contains("active")) {
        if (e.key === "Escape") {
            closeLightbox({ target: lightbox });
        } else if (e.key === "ArrowLeft") {
            navigateLightbox(-1, e);
        } else if (e.key === "ArrowRight") {
            navigateLightbox(1, e);
        }
    }
});

// ====== CARREGAR MAIS FOTOS ======
let photosLoaded = false;
function loadMorePhotos() {
    if (photosLoaded) return;
    
    const galleryGrid = document.getElementById("galleryGrid");
    if (!galleryGrid) return;
    
    const newPhotos = [
        { src: "https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1200", label: "Ocean Perspective", large: false },
        { src: "https://images.pexels.com/photos/390051/surfer-wave-sunset-the-indian-ocean-390051.jpeg?auto=compress&cs=tinysrgb&w=1200", label: "Sunset Carve", large: true },
        { src: "https://images.pexels.com/photos/1263986/pexels-photo-1263986.jpeg?auto=compress&cs=tinysrgb&w=1200", label: "Mountain Vista", large: false }
    ];

    newPhotos.forEach((photo) => {
        const newIndex = galleryImages.length;
        galleryImages.push(photo);
        
        const div = document.createElement("div");
        div.className = `gallery-item ${photo.large ? "large" : ""}`;
        div.onclick = () => openLightbox(newIndex);
        div.innerHTML = `
            <img class="gallery-image" src="${photo.src}" alt="${photo.label}">
            <div class="gallery-label">${photo.label}</div>
        `;
        galleryGrid.appendChild(div);
    });
    
    photosLoaded = true;
    event.target.textContent = "Todas as fotos carregadas";
    event.target.disabled = true;
    event.target.style.opacity = "0.5";
}

// ====== CARREGAR MAIS VÍDEOS ======
let videosLoaded = false;
function loadMoreVideos() {
    if (videosLoaded) return;
    
    const videoGrid = document.getElementById("videoGrid");
    if (!videoGrid) return;
    
    const newVideos = [
        { thumb: "v1", title: "Atlantic Waves – Portugal", meta: "4K • 3:05 • Documental" },
        { thumb: "v3", title: "Wild Coast – Nature Film", meta: "4K • 5:20 • Cinematic" }
    ];

    newVideos.forEach((video) => {
        const article = document.createElement("article");
        article.className = "video-card";
        article.innerHTML = `
            <div class="video-thumb ${video.thumb}">
                <div class="video-overlay"></div>
                <div class="play-button">
                    <div class="play-circle">
                        <div class="play-icon"></div>
                    </div>
                </div>
            </div>
            <div class="video-body">
                <h3 class="video-title">${video.title}</h3>
                <p class="video-meta">${video.meta}</p>
            </div>
        `;
        videoGrid.appendChild(article);
    });
    
    videosLoaded = true;
    event.target.textContent = "Todos os vídeos carregados";
    event.target.disabled = true;
    event.target.style.opacity = "0.5";
}

// ====== SLIDER ANTES / DEPOIS ======
document.querySelectorAll('.ba-wrapper[data-ba]').forEach(function(wrapper) {
    var afterImg  = wrapper.querySelector('.ba-after');
    var handle    = wrapper.querySelector('.ba-handle');
    var tagBefore = wrapper.querySelector('.ba-tag-before');
    var tagAfter  = wrapper.querySelector('.ba-tag-after');
    var dragging  = false;

    function setPos(clientX) {
        var rect = wrapper.getBoundingClientRect();
        var pct  = Math.min(Math.max((clientX - rect.left) / rect.width, 0.02), 0.98);
        afterImg.style.clipPath = 'inset(0 ' + ((1 - pct) * 100).toFixed(2) + '% 0 0)';
        handle.style.left       = (pct * 100).toFixed(2) + '%';
        tagBefore.style.right   = 'calc(' + ((1 - pct) * 100).toFixed(2) + '% + 0.6rem)';
        tagAfter.style.left     = 'calc(' + (pct * 100).toFixed(2) + '% + 0.6rem)';
    }

    // Inicializar a 50% após o layout estar pronto
    function initPos() {
        var rect = wrapper.getBoundingClientRect();
        if (rect.width > 0) {
            setPos(rect.left + rect.width * 0.5);
        } else {
            requestAnimationFrame(initPos);
        }
    }
    requestAnimationFrame(initPos);

    // Rato
    wrapper.addEventListener('mousedown', function(e) { dragging = true; setPos(e.clientX); e.preventDefault(); });
    window.addEventListener('mousemove',  function(e) { if (dragging) setPos(e.clientX); });
    window.addEventListener('mouseup',    function()  { dragging = false; });

    // Toque
    wrapper.addEventListener('touchstart', function(e) { dragging = true; setPos(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchmove',   function(e) { if (dragging) setPos(e.touches[0].clientX); },   { passive: true });
    window.addEventListener('touchend',    function()  { dragging = false; });
});
function handleSubmit(event) {
    event.preventDefault();
    
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const tipo = document.getElementById("tipo").value;
    const mensagem = document.getElementById("mensagem").value;
    
    alert(`Obrigado ${nome}! A tua mensagem foi enviada com sucesso.\n\nRespondo em breve ao email: ${email}`);
    
    // Reset form
    event.target.reset();
}