// Add your render details here
const projects = [
    { url: 'render1.jpg', title: 'Exterior Sunlight Study', caption: 'LuxCoreRender - Path Tracing' },
    { url: 'render2.jpg', title: 'Modern Interior', caption: 'Hosek-Wilkie Sky Model' },
    { url: 'render3.jpg', title: 'Architectural Detail', caption: 'Subdivision Surface Modeling' },
];

const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const fullImg = document.getElementById('fullImage');
const captionText = document.getElementById('caption');
const closeBtn = document.querySelector('.close');

// Load Gallery
projects.forEach(project => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.innerHTML = `<img src="${project.url}" alt="${project.title}">`;
    
    item.onclick = () => {
        lightbox.style.display = "flex";
        fullImg.src = project.url;
        captionText.innerHTML = `<strong>${project.title}</strong><br>${project.caption}`;
    };
    
    gallery.appendChild(item);
});

// Close Lightbox
closeBtn.onclick = () => lightbox.style.display = "none";
window.onclick = (event) => {
    if (event.target == lightbox) lightbox.style.display = "none";
};