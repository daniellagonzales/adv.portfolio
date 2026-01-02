// PLACES VISITED POPUP
const openGalleryBtn = document.getElementById("openGalleryBtn");
const galleryPopup = document.getElementById("galleryPopup");
const closeGalleryBtn = document.getElementById("closeGallery");

if (openGalleryBtn && galleryPopup && closeGalleryBtn) {
    openGalleryBtn.onclick = () => galleryPopup.style.display = "flex";
    closeGalleryBtn.onclick = () => galleryPopup.style.display = "none";

    galleryPopup.addEventListener("click", e => {
        if (e.target === galleryPopup) galleryPopup.style.display = "none";
    });
}


// FILTERING CEBU / BOHOL
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const target = btn.getAttribute("data-target");
        galleryItems.forEach(item => {
            if (item.classList.contains(target)) item.style.display = "block";
            else if (item.classList.contains("cebu") || item.classList.contains("bohol")) item.style.display = "none";
        });
    });
});

// Set default filter
const defaultFilter = document.querySelector("[data-target='cebu']");
if (defaultFilter) defaultFilter.click();


// ORGANIZERS POPUP
const openOrgBtn = document.getElementById("openOrganizersBtn");
const organizersPopup = document.getElementById("organizersPopup");
const closeOrgBtn = document.getElementById("closeOrganizers");

if (openOrgBtn && organizersPopup && closeOrgBtn) {
    openOrgBtn.onclick = () => organizersPopup.style.display = "flex";
    closeOrgBtn.onclick = () => organizersPopup.style.display = "none";

    organizersPopup.addEventListener("click", e => {
        if (e.target === organizersPopup) organizersPopup.style.display = "none";
    });
}

// OPEN DAY POPUPS
document.querySelectorAll('.open-popup').forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-target');
        const popup = document.querySelector(target);
        if (popup) popup.style.display = "flex";
    });
});

// CLOSE POPUPS
document.querySelectorAll('.close').forEach(btn => {
    btn.addEventListener('click', () => {
        const popup = btn.closest('.popup-overlay');
        if (popup) popup.style.display = "none";
    });
});

// CLICK OUTSIDE TO CLOSE
document.querySelectorAll('.popup-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
        if (e.target === overlay) overlay.style.display = "none";
    });
});


console.log("Journal page ready");

// About Me Modal
const aboutBtn = document.getElementById("aboutBtn");
const aboutModal = document.getElementById("aboutModal");
const closeAbout = document.getElementById("closeAbout");

aboutBtn.onclick = function() {
  aboutModal.style.display = "block";
}

closeAbout.onclick = function() {
  aboutModal.style.display = "none";
}

// Skills Modal
const skillsBtn = document.getElementById("skillsBtn");
const skillsModal = document.getElementById("skillsModal");
const closeSkills = document.getElementById("closeSkills");

skillsBtn.onclick = function() {
  skillsModal.style.display = "block";
}

closeSkills.onclick = function() {
  skillsModal.style.display = "none";
}

// Close modals when clicking outside
window.onclick = function(event) {
  if (event.target == aboutModal) {
    aboutModal.style.display = "none";
  }
  if (event.target == skillsModal) {
    skillsModal.style.display = "none";
  }
}
