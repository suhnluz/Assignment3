// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
    // Set current year in footer
    const currentYearElements = document.querySelectorAll('#currentYear');
    if (currentYearElements.length > 0) {
        const currentYear = new Date().getFullYear();
        currentYearElements.forEach(el => {
            el.textContent = currentYear;
        });
    }

    // Load risk map data if on home page
    if (document.getElementById('riskMapGrid')) {
        loadRiskMapData();
    }

    // Initialize contact form if on contact page
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        initializeContactForm();
    }
});

// Global variable to store all predictions
let allPredictions = [];
let currentFilter = 'all';
let currentSort = 'none';

// Load risk map predictions from JSON
async function loadRiskMapData() {
    try {
        const response = await fetch('data/predictions.json');
        const data = await response.json();

        // Store all predictions globally
        allPredictions = data.predictions;

        // Initialize filter and sort buttons
        initializeFilterButtons();
        initializeSortButtons();

        // Display predictions
        displayPredictions(allPredictions);

        // Update stats
        updateStats(data.stats);
    } catch (error) {
        console.error('Error loading risk map data:', error);
        const mapGrid = document.getElementById('riskMapGrid');
        if (mapGrid) {
            mapGrid.innerHTML = '<p style="text-align: center; color: var(--earth-600);">No risk predictions available at this time.</p>';
        }
    }
}

// Display predictions with current filter and sort
function displayPredictions(predictions) {
    const mapGrid = document.getElementById('riskMapGrid');
    if (!mapGrid) return;

    // Apply filter
    let filtered = predictions;
    if (currentFilter !== 'all') {
        filtered = predictions.filter(p =>
            p.disease_type.toLowerCase() === currentFilter.toLowerCase()
        );
    }

    // Apply sort
    let sorted = [...filtered];
    if (currentSort === 'risk-high') {
        sorted.sort((a, b) => b.risk_score - a.risk_score);
    } else if (currentSort === 'risk-low') {
        sorted.sort((a, b) => a.risk_score - b.risk_score);
    } else if (currentSort === 'region') {
        sorted.sort((a, b) => a.region.localeCompare(b.region));
    }

    // Clear existing content
    mapGrid.innerHTML = '';

    // Create risk cards for each prediction
    sorted.forEach(prediction => {
        const card = createRiskCard(prediction);
        mapGrid.appendChild(card);
    });

    // Show message if no results
    if (sorted.length === 0) {
        mapGrid.innerHTML = '<p style="text-align: center; color: var(--earth-600); padding: 2rem;">No predictions match the selected filter.</p>';
    }
}

// Initialize filter buttons
function initializeFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Update current filter
            currentFilter = this.getAttribute('data-filter');
            // Reset sort
            currentSort = 'none';
            document.querySelectorAll('.sort-btn').forEach(btn => btn.classList.remove('active'));
            // Display filtered predictions
            displayPredictions(allPredictions);
        });
    });
}

// Initialize sort buttons
function initializeSortButtons() {
    const sortButtons = document.querySelectorAll('.sort-btn');
    sortButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Remove active class from all sort buttons
            sortButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Update current sort
            currentSort = this.getAttribute('data-sort');
            // Display sorted predictions
            displayPredictions(allPredictions);
        });
    });
}

// Create a risk card element
function createRiskCard(prediction) {
    const card = document.createElement('div');
    card.className = `risk-card risk-${prediction.risk_level.toLowerCase()}`;

    const riskLevelClass = prediction.risk_level.toLowerCase();
    const forecastDate = new Date(prediction.forecast_date).toLocaleDateString();

    card.innerHTML = `
        <h3>${prediction.region}</h3>
        <div class="risk-details">
            <p><span class="detail-label">Disease:</span> ${prediction.disease_type}</p>
            <p><span class="detail-label">Risk Level:</span> 
                <span class="risk-badge ${riskLevelClass}">${prediction.risk_level.toUpperCase()}</span>
            </p>
            <p><span class="detail-label">Risk Score:</span> ${prediction.risk_score}/100</p>
            <p><span class="detail-label">Forecast Date:</span> ${forecastDate}</p>
            <p><span class="detail-label">Temperature:</span> ${prediction.temperature}°C</p>
            <p><span class="detail-label">Humidity:</span> ${prediction.humidity}%</p>
        </div>
    `;

    // Add click interaction
    card.addEventListener('click', function () {
        showRiskDetails(prediction);
    });

    return card;
}

// Show risk details in a modal
function showRiskDetails(prediction) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Risk Details: ${prediction.region}</h2>
                <button class="modal-close" aria-label="Close modal">&times;</button>
            </div>
            <div class="modal-body">
                <div class="detail-row">
                    <span class="detail-label">Disease Type:</span>
                    <span class="detail-value">${prediction.disease_type}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Risk Level:</span>
                    <span class="detail-value risk-${prediction.risk_level.toLowerCase()}">${prediction.risk_level}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Risk Score:</span>
                    <span class="detail-value">${prediction.risk_score}/100</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Forecast Date:</span>
                    <span class="detail-value">${new Date(prediction.forecast_date).toLocaleDateString()}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Temperature:</span>
                    <span class="detail-value">${prediction.temperature}°C</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Humidity:</span>
                    <span class="detail-value">${prediction.humidity}%</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Rainfall:</span>
                    <span class="detail-value">${prediction.rainfall}mm</span>
                </div>
            </div>
            <div class="modal-footer">
                <button class="modal-close-btn">Close</button>
            </div>
        </div>
    `;

    // Add to page
    document.body.appendChild(modal);

    // Close modal handlers
    const closeModal = () => {
        document.body.removeChild(modal);
    };

    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-close-btn').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escapeHandler);
        }
    });
}

// Update statistics
function updateStats(stats) {
    const totalHotspots = document.getElementById('totalHotspots');
    const highRiskAreas = document.getElementById('highRiskAreas');
    const forecastDays = document.getElementById('forecastDays');
    const diseasesTracked = document.getElementById('diseasesTracked');

    if (totalHotspots) totalHotspots.textContent = stats.total_hotspots || 10;
    if (highRiskAreas) highRiskAreas.textContent = stats.high_risk_areas || 4;
    if (forecastDays) forecastDays.textContent = stats.forecast_days || 14;
    if (diseasesTracked) diseasesTracked.textContent = stats.diseases_tracked || 2;
}

// Initialize contact form validation
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const successMessage = document.getElementById('successMessage');

    // Real-time validation
    nameInput.addEventListener('blur', function () {
        validateName();
    });

    emailInput.addEventListener('blur', function () {
        validateEmail();
    });

    messageInput.addEventListener('blur', function () {
        validateMessage();
    });

    // Clear errors on input
    nameInput.addEventListener('input', function () {
        clearError('nameError');
        nameInput.classList.remove('error');
    });

    emailInput.addEventListener('input', function () {
        clearError('emailError');
        emailInput.classList.remove('error');
    });

    messageInput.addEventListener('input', function () {
        clearError('messageError');
        messageInput.classList.remove('error');
    });

    // Form submission
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        if (isNameValid && isEmailValid && isMessageValid) {
            // Form is valid - in a real app, this would send to a backend
            console.log('Form submitted:', {
                name: nameInput.value,
                email: emailInput.value,
                organization: document.getElementById('organization').value,
                message: messageInput.value
            });

            // Show success message
            successMessage.style.display = 'block';
            form.reset();

            // Hide success message after 5 seconds
            setTimeout(function () {
                successMessage.style.display = 'none';
            }, 5000);
        }
    });
}

// Validate name field
function validateName() {
    const nameInput = document.getElementById('name');
    const nameError = document.getElementById('nameError');
    const name = nameInput.value.trim();

    if (!name) {
        showError('nameError', 'Name is required');
        nameInput.classList.add('error');
        return false;
    }

    clearError('nameError');
    nameInput.classList.remove('error');
    return true;
}

// Validate email field
function validateEmail() {
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
        showError('emailError', 'Email is required');
        emailInput.classList.add('error');
        return false;
    }

    if (!emailRegex.test(email)) {
        showError('emailError', 'Please enter a valid email address');
        emailInput.classList.add('error');
        return false;
    }

    clearError('emailError');
    emailInput.classList.remove('error');
    return true;
}

// Validate message field
function validateMessage() {
    const messageInput = document.getElementById('message');
    const messageError = document.getElementById('messageError');
    const message = messageInput.value.trim();

    if (!message) {
        showError('messageError', 'Message is required');
        messageInput.classList.add('error');
        return false;
    }

    if (message.length < 10) {
        showError('messageError', 'Message must be at least 10 characters long');
        messageInput.classList.add('error');
        return false;
    }

    clearError('messageError');
    messageInput.classList.remove('error');
    return true;
}

// Show error message
function showError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Clear error message
function clearError(errorId) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = '';
    }
}

