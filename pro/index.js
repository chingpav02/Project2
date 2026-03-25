// ១. ទាញទិន្នន័យ Services ពី JSON
async function fetchServices() {
    try {
        const res = await fetch('data.json');
        const data = await res.json();
        const list = document.getElementById('services-list');

        data.services.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div style="font-size: 50px;">${item.icon}</div>
                <h3 style="margin: 15px 0;">${item.title || item.json_title}</h3>
                <p style="color: #777; font-size: 14px;">${item.description}</p>
            `;
            list.appendChild(card);
        });
    } catch (err) {
        console.error("Error loading services:", err);
    }
}

// ២. បញ្ជា Contact Form
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('សាររបស់អ្នកត្រូវបានផ្ញើ! សូមអរគុណ។');
    e.target.reset(); // លុបអក្សរក្នុង Form វិញ
});

// ដំណើរការពេលបើក Page
window.onload = fetchServices;
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// រក្សាកូដ fetchServices() ពីមុនដដែល...