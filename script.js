const galleryData = [
  {
    id: 1,
    title: "Mona Lisa",
    artist: "Leonardo da Vinci",
    year: "1503-1506",
    period: "renaissance",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "The Mona Lisa is a half-length portrait painting by Italian artist Leonardo da Vinci. It is considered an archetypal masterpiece of the Italian Renaissance."
  },
  {
    id: 2,
    title: "The Starry Night",
    artist: "Vincent van Gogh",
    year: "1889",
    period: "post-impressionism",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "The Starry Night is an oil on canvas painting by Dutch Post-Impressionist painter Vincent van Gogh. Painted in June 1889, it depicts the view from the east-facing window of his asylum room."
  },
  {
    id: 3,
    title: "Girl with a Pearl Earring",
    artist: "Johannes Vermeer",
    year: "1665",
    period: "baroque",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1349&q=80",
    description: "Girl with a Pearl Earring is an oil painting by Dutch Golden Age painter Johannes Vermeer. It is a tronie of a girl with a headscarf and a pearl earring."
  },
  {
    id: 4,
    title: "The Persistence of Memory",
    artist: "Salvador Dalí",
    year: "1931",
    period: "surrealism",
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1352&q=80",
    description: "The Persistence of Memory is a 1931 painting by artist Salvador Dalí, and is one of his most recognizable works. The well-known surrealist piece introduces the image of the soft melting pocket watch."
  },
  {
    id: 5,
    title: "The Birth of Venus",
    artist: "Sandro Botticelli",
    year: "1485",
    period: "renaissance",
    image: "https://images.unsplash.com/photo-1578301978014-9c6b6b8a5c0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "The Birth of Venus is a painting by the Italian artist Sandro Botticelli, probably made in the mid 1480s. It depicts the goddess Venus arriving at the shore after her birth."
  },
  {
    id: 6,
    title: "Water Lilies",
    artist: "Claude Monet",
    year: "1916",
    period: "impressionism",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "Water Lilies is a series of approximately 250 oil paintings by French Impressionist Claude Monet. The paintings depict his flower garden at his home in Giverny."
  },
  {
    id: 7,
    title: "The Night Watch",
    artist: "Rembrandt van Rijn",
    year: "1642",
    period: "baroque",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "The Night Watch is a 1642 painting by Rembrandt van Rijn. It is in the collection of the Amsterdam Museum but is prominently displayed in the Rijksmuseum as the best-known painting in its collection."
  },
  {
    id: 8,
    title: "The Scream",
    artist: "Edvard Munch",
    year: "1893",
    period: "expressionism",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "The Scream is the popular name given to a composition created by Norwegian Expressionist artist Edvard Munch in 1893. The agonized face in the painting has become one of the most iconic images of art."
  }
];


function generateGalleryItems(filter = 'all') {
  const galleryContainer = document.getElementById('gallery-container');
  galleryContainer.innerHTML = '';

  const filteredData = filter === 'all'
    ? galleryData
    : galleryData.filter(item => item.period === filter);

  filteredData.forEach(item => {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'col-md-6 col-lg-4 col-xl-3 gallery-item';
    galleryItem.setAttribute('data-period', item.period);

    galleryItem.innerHTML = `
            <div class="card h-100">
                <img src="${item.image}" class="card-img-top" alt="${item.title}">
                <div class="card-body">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="artist">${item.artist}</p>
                    <p class="year">${item.year}</p>
                    <p class="card-text">${item.description}</p>
                </div>
                <div class="card-footer bg-transparent">
                    <small class="text-muted">${item.period.charAt(0).toUpperCase() + item.period.slice(1)}</small>
                </div>
            </div>
        `;

    galleryContainer.appendChild(galleryItem);
  });
}


document.addEventListener('DOMContentLoaded', function () {
  generateGalleryItems();


  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(button => {
    button.addEventListener('click', function () {

      filterButtons.forEach(btn => btn.classList.remove('active'));


      this.classList.add('active');

      const filterValue = this.getAttribute('data-filter');
      generateGalleryItems(filterValue);
    });
  });
});