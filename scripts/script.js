document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.getElementById('carousel');
  const imgDir = '../images/';
  const imgFiles = [
    'WhatsApp Image 2026-11-27 at 11.16.42.jpeg',
    'WhatsApp Image 2026-11-27 at 11.16.43 (1).jpeg',
    'WhatsApp Image 2026-11-27 at 11.16.43.jpeg',
    'WhatsApp Image 2026-11-27 at 11.16.44.jpeg',
    'WhatsApp Image 2026-11-27 at 11.16.45 (1).jpeg',
    'WhatsApp Image 2026-11-27 at 11.16.45.jpeg',
    'WhatsApp Image 2026-11-27 at 11.16.46.jpeg',
    'WhatsApp Image 2026-11-27 at 11.16.48.jpeg',
    'WhatsApp Image 2026-11-27 at 11.16.50.jpeg',
    'WhatsApp Image 2026-11-27 at 11.16.51.jpeg',
    'WhatsApp Image 2026-11-27 at 11.16.52.jpeg',
    'WhatsApp Image 2026-11-27 at 11.16.54.jpeg',
    'WhatsApp Image 2026-11-27 at 11.17.00.jpeg',
    'WhatsApp Image 2026-11-27 at 11.17.02.jpeg',
    'WhatsApp Image 2026-11-27 at 11.17.05 (1).jpeg',
    'WhatsApp Image 2026-11-27 at 11.17.05.jpeg',
    'WhatsApp Image 2026-11-27 at 11.17.06.jpeg',
    'WhatsApp Image 2026-11-27 at 11.18.26.jpeg' // logo
  ];

  imgFiles.forEach(file => {
    const img = document.createElement('img');
    img.src = `${imgDir}${encodeURIComponent(file)}`;
    img.alt = file.replace(/_/g, ' ');
    carousel.appendChild(img);
  });
});