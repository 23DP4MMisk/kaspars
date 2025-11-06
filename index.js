document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const successMessage = document.getElementById('successMessage');

    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    
    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
        
        
        setTimeout(() => {
            errorElement.style.transition = 'all 0.3s ease';
        }, 10);
    }

    
    function hideError(errorElement) {
        errorElement.classList.remove('show');
    }

   
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
       
        if (nameInput.value.trim() === '') {
            showError(nameError, 'Lūdzu, ievadiet savu vārdu');
            isValid = false;
        } else {
            hideError(nameError);
        }
        
        
        if (emailInput.value.trim() === '') {
            showError(emailError, 'Lūdzu, ievadiet e-pasta adresi');
            isValid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            showError(emailError, 'Lūdzu, ievadiet derīgu e-pasta adresi');
            isValid = false;
        } else {
            hideError(emailError);
        }
        
        
        if (messageInput.value.trim() === '') {
            showError(messageError, 'Lūdzu, ievadiet ziņojumu');
            isValid = false;
        } else {
            hideError(messageError);
        }
        
       
        if (isValid) {
           
            successMessage.style.display = 'block';
            
            
            form.reset();
            
            
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 3000);
        }
    });

    
    nameInput.addEventListener('input', function() {
        if (nameInput.value.trim() !== '') {
            hideError(nameError);
        }
    });

    emailInput.addEventListener('input', function() {
        if (emailInput.value.trim() !== '' && isValidEmail(emailInput.value.trim())) {
            hideError(emailError);
        }
    });

    messageInput.addEventListener('input', function() {
        if (messageInput.value.trim() !== '') {
            hideError(messageError);
        }
    });

    
    const cardsContainer = document.getElementById('cardsContainer');
    const searchInput = document.getElementById('searchInput');
    const noResults = document.getElementById('noResults');
    const createCardBtn = document.getElementById('createCardBtn');
    const newCardTitle = document.getElementById('newCardTitle');
    const newCardContent = document.getElementById('newCardContent');

    
    const editModal = document.getElementById('editModal');
    const editCardTitle = document.getElementById('editCardTitle');
    const editCardContent = document.getElementById('editCardContent');
    const saveEditBtn = document.getElementById('saveEditBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');

    
    let currentEditCardId = null;

    
    let cardsData = [];

    
    function loadCardsFromStorage() {
        const savedCards = localStorage.getItem('cardsData');
        if (savedCards) {
            cardsData = JSON.parse(savedCards);
        } else {
            
            cardsData = [
                {
                    id: generateId(),
                    title: "JavaScript Pamati",
                    content: "JavaScript ir programmēšanas valoda, ko izmanto web izstrādē."
                },
                {
                    id: generateId(),
                    title: "HTML Struktūra",
                    content: "HTML nodrošina web lapas struktūru un saturu."
                },
                {
                    id: generateId(),
                    title: "CSS Stilizēšana",
                    content: "CSS izmanto web lapu vizuālai noformēšanai."
                },
                {
                    id: generateId(),
                    title: "Formas Validācija",
                    content: "Formas validācija nodrošina, ka lietotājs ievada pareizus datus."
                },
                {
                    id: generateId(),
                    title: "DOM Manipulācija",
                    content: "DOM ļauj manipulēt ar HTML elementiem, izmantojot JavaScript."
                },
                {
                    id: generateId(),
                    title: "Event Listeners",
                    content: "Event listeners reaģē uz lietotāja darbībām web lapā."
                },
                {
                    id: generateId(),
                    title: "Responsive Design",
                    content: "Responsive design nodrošina, ka web lapa izskatās labi uz visām ierīcēm."
                },
                {
                    id: generateId(),
                    title: "AJAX un Fetch API",
                    content: "AJAX un Fetch API ļauj iegūt datus no servera bez lapas pārlādēšanas."
                }
            ];
            saveCardsToStorage();
        }
        generateCards();
    }

    
    function saveCardsToStorage() {
        localStorage.setItem('cardsData', JSON.stringify(cardsData));
    }

    
    function generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    
    function createCard(title, content) {
        const newCard = {
            id: generateId(),
            title: title,
            content: content
        };
        cardsData.push(newCard);
        saveCardsToStorage();
        generateCards();
        
        
        newCardTitle.value = '';
        newCardContent.value = '';
    }

    
    function editCard(id, newTitle, newContent) {
        const cardIndex = cardsData.findIndex(card => card.id === id);
        if (cardIndex !== -1) {
            cardsData[cardIndex].title = newTitle;
            cardsData[cardIndex].content = newContent;
            saveCardsToStorage();
            generateCards();
        }
    }

    
    function deleteCard(id) {
        if (confirm('Vai tiešām vēlaties dzēst šo kartīti?')) {
            cardsData = cardsData.filter(card => card.id !== id);
            saveCardsToStorage();
            generateCards();
        }
    }

    
    function openEditModal(card) {
        currentEditCardId = card.id;
        editCardTitle.value = card.title;
        editCardContent.value = card.content;
        editModal.style.display = 'flex';
    }

    
    function closeEditModal() {
        editModal.style.display = 'none';
        currentEditCardId = null;
    }

    
    function generateCards() {
        cardsContainer.innerHTML = '';
        
        cardsData.forEach(card => {
            const cardElement = document.createElement('div');
            cardElement.className = 'card';
            cardElement.setAttribute('data-id', card.id);
            cardElement.innerHTML = `
                <h3>${card.title}</h3>
                <p>${card.content}</p>
                <div class="card-actions">
                    <button class="edit-btn" data-id="${card.id}">Labot</button>
                    <button class="delete-btn" data-id="${card.id}">Dzēst</button>
                </div>
            `;
            cardsContainer.appendChild(cardElement);
        });
        
        
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const cardId = this.getAttribute('data-id');
                const card = cardsData.find(c => c.id === cardId);
                if (card) {
                    openEditModal(card);
                }
            });
        });
        
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const cardId = this.getAttribute('data-id');
                deleteCard(cardId);
            });
        });
    }

    
    searchInput.addEventListener('input', function() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const cards = document.querySelectorAll('.card');
        let visibleCards = 0;
        
        cards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const content = card.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || content.includes(searchTerm)) {
                card.classList.remove('hidden');
                visibleCards++;
            } else {
                card.classList.add('hidden');
            }
        });
        
        if (visibleCards === 0 && searchTerm !== '') {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
        }
    });

    
    createCardBtn.addEventListener('click', function() {
        const title = newCardTitle.value.trim();
        const content = newCardContent.value.trim();
        
        if (title && content) {
            createCard(title, content);
        } else {
            alert('Lūdzu, aizpildiet abus laukus!');
        }
    });

    
    saveEditBtn.addEventListener('click', function() {
        if (currentEditCardId) {
            const newTitle = editCardTitle.value.trim();
            const newContent = editCardContent.value.trim();
            
            if (newTitle && newContent) {
                editCard(currentEditCardId, newTitle, newContent);
                closeEditModal();
            } else {
                alert('Lūdzu, aizpildiet abus laukus!');
            }
        }
    });

    
    cancelEditBtn.addEventListener('click', closeEditModal);

    
    editModal.addEventListener('click', function(e) {
        if (e.target === editModal) {
            closeEditModal();
        }
    });

    
    loadCardsFromStorage();
});