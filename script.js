// script.js - Main JavaScript for College Selection System

// College Data
const colleges = [
    {
        id: 1,
        name: "ABC Engineering College",
        location: "Bangalore, Karnataka",
        rating: 4.5,
        courses: ["Computer Science", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering"],
        fees: "₹85,000/year",
        placement: "92%",
        avgPackage: "₹8.5 LPA",
        highestPackage: "₹22 LPA",
        established: 1998,
        accreditation: "NAAC A+",
        facilities: ["Hostel", "Library", "Sports", "Labs"],
        features: ["Industry Connect", "Research Focus", "International Exchange"],
        type: "Engineering"
    },
    {
        id: 2,
        name: "XYZ University",
        location: "Delhi, NCR",
        rating: 4.7,
        courses: ["Business Administration", "Computer Science", "Data Science", "Artificial Intelligence"],
        fees: "₹1,20,000/year",
        placement: "95%",
        avgPackage: "₹10.2 LPA",
        highestPackage: "₹28 LPA",
        established: 2005,
        accreditation: "NAAC A++",
        facilities: ["Hostel", "Library", "Gym", "Cafeteria", "Sports Complex"],
        features: ["Startup Incubator", "Global Alumni", "Corporate Partnerships"],
        type: "Business"
    },
    {
        id: 3,
        name: "PQR Medical College",
        location: "Chennai, Tamil Nadu",
        rating: 4.8,
        courses: ["MBBS", "MD", "MS", "Nursing"],
        fees: "₹2,50,000/year",
        placement: "88%",
        avgPackage: "₹7.8 LPA",
        highestPackage: "₹18 LPA",
        established: 1985,
        accreditation: "MCI Approved",
        facilities: ["Hospital", "Hostel", "Library", "Research Center"],
        features: ["Teaching Hospital", "Research Grants", "International Conferences"],
        type: "Medical"
    },
    {
        id: 4,
        name: "LMN Arts & Science College",
        location: "Kochi, Kerala",
        rating: 4.3,
        courses: ["B.Sc Physics", "B.A English", "B.Com", "BBA"],
        fees: "₹45,000/year",
        placement: "78%",
        avgPackage: "₹4.2 LPA",
        highestPackage: "₹12 LPA",
        established: 1975,
        accreditation: "NAAC A",
        facilities: ["Library", "Auditorium", "Sports", "Computer Lab"],
        features: ["Cultural Activities", "Placement Training", "Skill Development"],
        type: "Arts"
    },
    {
        id: 5,
        name: "Global Business School",
        location: "Mumbai, Maharashtra",
        rating: 4.6,
        courses: ["MBA", "BBA", "PGDM", "Executive MBA"],
        fees: "₹3,50,000/year",
        placement: "96%",
        avgPackage: "₹12.5 LPA",
        highestPackage: "₹35 LPA",
        established: 2000,
        accreditation: "AICTE Approved",
        facilities: ["Hostel", "Library", "Case Study Rooms", "Auditorium"],
        features: ["Industry Visits", "International Faculty", "Case Based Learning"],
        type: "Business"
    },
    {
        id: 6,
        name: "Innovation Tech Institute",
        location: "Hyderabad, Telangana",
        rating: 4.4,
        courses: ["Computer Science", "IT", "Cyber Security", "Cloud Computing"],
        fees: "₹95,000/year",
        placement: "90%",
        avgPackage: "₹7.8 LPA",
        highestPackage: "₹20 LPA",
        established: 2010,
        accreditation: "UGC Approved",
        facilities: ["Hostel", "24/7 Lab", "Library", "Innovation Center"],
        features: ["Hackathons", "Startup Support", "Industry Projects"],
        type: "Engineering"
    }
];

// Comparison array (loaded from localStorage)
let comparisonList = JSON.parse(localStorage.getItem('comparisonList')) || [];

// DOM Elements
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notification-text');

// Utility Functions
function showNotification(message, type = 'success') {
    if (!notification || !notificationText) return;
    
    notificationText.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href').split('/').pop();
        if (href === currentPage) {
            link.classList.add('active');
        }
    });
}

function getStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// College Comparison Functions
function addToCompare(collegeId) {
    const college = colleges.find(c => c.id === collegeId);
    
    if (!college) {
        showNotification('College not found!', 'error');
        return;
    }
    
    // Check if already in comparison
    if (comparisonList.some(c => c.id === collegeId)) {
        showNotification('College already in comparison list!', 'info');
        return;
    }
    
    // Check if comparison list is full (max 4)
    if (comparisonList.length >= 4) {
        showNotification('Cannot add more than 4 colleges to comparison!', 'error');
        return;
    }
    
    // Add to comparison
    comparisonList.push(college);
    localStorage.setItem('comparisonList', JSON.stringify(comparisonList));
    
    // Update UI if on compare page
    if (window.location.pathname.includes('compare.html')) {
        renderComparisonTable();
    }
    
    // Update dashboard count if on dashboard
    updateComparisonCount();
    
    showNotification(`${college.name} added to comparison!`);
    
    // Update button text if on colleges page
    const button = document.querySelector(`.compare-btn-${collegeId}`);
    if (button) {
        button.innerHTML = '<i class="fas fa-check"></i> Added to Compare';
        button.disabled = true;
        button.style.backgroundColor = '#95a5a6';
    }
}

function removeFromCompare(collegeId) {
    comparisonList = comparisonList.filter(c => c.id !== collegeId);
    localStorage.setItem('comparisonList', JSON.stringify(comparisonList));
    
    // Update UI
    if (window.location.pathname.includes('compare.html')) {
        renderComparisonTable();
    }
    
    // Update dashboard count
    updateComparisonCount();
    
    // Update button on colleges page
    const button = document.querySelector(`.compare-btn-${collegeId}`);
    if (button) {
        button.innerHTML = '<i class="fas fa-balance-scale"></i> Add to Compare';
        button.disabled = false;
        button.style.backgroundColor = '';
    }
    
    showNotification('College removed from comparison!', 'info');
}

function clearAllComparisons() {
    if (comparisonList.length === 0) {
        showNotification('No colleges to clear!', 'info');
        return;
    }
    
    if (confirm('Are you sure you want to clear all comparisons?')) {
        comparisonList = [];
        localStorage.setItem('comparisonList', JSON.stringify(comparisonList));
        
        if (window.location.pathname.includes('compare.html')) {
            renderComparisonTable();
        }
        
        updateComparisonCount();
        
        // Reset all compare buttons on colleges page
        document.querySelectorAll('[class*="compare-btn-"]').forEach(button => {
            button.innerHTML = '<i class="fas fa-balance-scale"></i> Add to Compare';
            button.disabled = false;
            button.style.backgroundColor = '';
        });
        
        showNotification('All comparisons cleared!', 'info');
    }
}

function updateComparisonCount() {
    const compareCount = document.getElementById('compare-count');
    const comparisonCount = document.getElementById('comparison-count');
    
    if (compareCount) {
        compareCount.textContent = `${comparisonList.length} college(s) selected`;
    }
    
    if (comparisonCount) {
        comparisonCount.textContent = comparisonList.length;
    }
}

// College Display Functions
function renderColleges() {
    const container = document.getElementById('colleges-grid');
    const countElement = document.getElementById('college-count');
    
    if (!container) return;
    
    let filteredColleges = [...colleges];
    
    // Apply filters if any
    const locationFilter = document.getElementById('location-filter')?.value || '';
    const courseFilter = document.getElementById('course-filter')?.value || '';
    const ratingFilter = parseFloat(document.getElementById('rating-filter')?.value) || 0;
    const placementFilter = parseFloat(document.getElementById('placement-filter')?.value) || 0;
    
    if (locationFilter || courseFilter || ratingFilter > 0 || placementFilter > 0) {
        filteredColleges = colleges.filter(college => {
            // Location filter
            if (locationFilter && !college.location.toLowerCase().includes(locationFilter.toLowerCase())) {
                return false;
            }
            
            // Course filter
            if (courseFilter && !college.type.toLowerCase().includes(courseFilter.toLowerCase())) {
                return false;
            }
            
            // Rating filter
            if (ratingFilter > 0 && college.rating < ratingFilter) {
                return false;
            }
            
            // Placement filter
            const placementPercent = parseFloat(college.placement);
            if (placementFilter > 0 && placementPercent < placementFilter) {
                return false;
            }
            
            return true;
        });
    }
    
    // Clear container
    container.innerHTML = '';
    
    if (filteredColleges.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-search"></i>
                <h3>No colleges found</h3>
                <p>Try adjusting your filters to find more colleges</p>
                <button class="btn btn-outline" onclick="resetFilters()">
                    <i class="fas fa-redo"></i> Reset Filters
                </button>
            </div>
        `;
    } else {
        filteredColleges.forEach(college => {
            const isInComparison = comparisonList.some(c => c.id === college.id);
            
            const collegeCard = document.createElement('div');
            collegeCard.className = 'college-card';
            collegeCard.innerHTML = `
                <div class="college-header">
                    <div class="college-rating">
                        ${getStarRating(college.rating)}
                        <span>${college.rating}/5</span>
                    </div>
                    <h3>${college.name}</h3>
                    <div class="college-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${college.location}
                    </div>
                    <div class="college-badge">${college.accreditation}</div>
                </div>
                <div class="college-content">
                    <div class="college-details">
                        <div class="detail-row">
                            <span class="detail-label">Established</span>
                            <span class="detail-value">${college.established}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Average Fees</span>
                            <span class="detail-value">${college.fees}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Placement Rate</span>
                            <span class="detail-value">${college.placement}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Avg. Package</span>
                            <span class="detail-value">${college.avgPackage}</span>
                        </div>
                    </div>
                    
                    <div class="college-features">
                        ${college.features.map(feature => `<span class="feature">${feature}</span>`).join('')}
                    </div>
                    
                    <div class="college-actions">
                        <button class="btn btn-secondary compare-btn-${college.id}" 
                                onclick="addToCompare(${college.id})"
                                ${isInComparison ? 'disabled style="background-color: #95a5a6;"' : ''}>
                            <i class="fas fa-balance-scale"></i> 
                            ${isInComparison ? 'Added to Compare' : 'Add to Compare'}
                        </button>
                        <button class="btn btn-outline" onclick="viewCollegeDetails(${college.id})">
                            <i class="fas fa-info-circle"></i> View Details
                        </button>
                        <button class="btn" onclick="saveCollege(${college.id})">
                            <i class="fas fa-bookmark"></i> Save
                        </button>
                    </div>
                </div>
            `;
            
            container.appendChild(collegeCard);
        });
    }
    
    // Update count
    if (countElement) {
        countElement.textContent = filteredColleges.length;
    }
}

function applyFilters() {
    renderColleges();
    showNotification(`Filters applied! Found ${document.getElementById('college-count')?.textContent || 0} colleges.`, 'info');
}

function resetFilters() {
    const filters = ['location-filter', 'course-filter', 'rating-filter', 'placement-filter'];
    filters.forEach(id => {
        const element = document.getElementById(id);
        if (element) element.value = '';
    });
    applyFilters();
}

function viewCollegeDetails(collegeId) {
    const college = colleges.find(c => c.id === collegeId);
    if (!college) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.id = 'college-details-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closeModal()">&times;</button>
            <div class="modal-header">
                <h3>${college.name}</h3>
                <p><i class="fas fa-map-marker-alt"></i> ${college.location} | ${college.accreditation} | Est. ${college.established}</p>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
                <div style="background-color: #f8f9fa; padding: 1rem; border-radius: 5px;">
                    <div style="font-weight: 600; color: var(--primary);">Rating</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--secondary);">
                        ${college.rating}/5 ${getStarRating(college.rating)}
                    </div>
                </div>
                <div style="background-color: #f8f9fa; padding: 1rem; border-radius: 5px;">
                    <div style="font-weight: 600; color: var(--primary);">Annual Fees</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--accent);">${college.fees}</div>
                </div>
                <div style="background-color: #f8f9fa; padding: 1rem; border-radius: 5px;">
                    <div style="font-weight: 600; color: var(--primary);">Placement Rate</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--success);">${college.placement}</div>
                </div>
            </div>
            
            <h4 style="color: var(--primary); margin-bottom: 0.5rem;">Courses Offered</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem;">
                ${college.courses.map(course => `<span style="background-color: #e8f4fc; color: var(--secondary); padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.9rem;">${course}</span>`).join('')}
            </div>
            
            <h4 style="color: var(--primary); margin-bottom: 0.5rem;">Key Features</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem;">
                ${college.features.map(feature => `<span style="background-color: #ffeaa7; color: #e17055; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.9rem;">${feature}</span>`).join('')}
            </div>
            
            <h4 style="color: var(--primary); margin-bottom: 0.5rem;">Facilities</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem;">
                ${college.facilities.map(facility => `<span style="background-color: #dfe6e9; color: #636e72; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.9rem;">${facility}</span>`).join('')}
            </div>
            
            <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                <button class="btn btn-secondary" onclick="addToCompare(${college.id}); closeModal();">
                    <i class="fas fa-balance-scale"></i> Add to Compare
                </button>
                <button class="btn" onclick="saveCollege(${college.id}); showNotification('College saved to your list!');">
                    <i class="fas fa-bookmark"></i> Save College
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function closeModal() {
    const modal = document.getElementById('college-details-modal');
    if (modal) {
        modal.remove();
    }
}

// Comparison Page Functions
function renderComparisonTable() {
    const table = document.getElementById('compare-table');
    const tbody = document.getElementById('compare-tbody');
    const emptyState = document.getElementById('empty-state');
    const summarySection = document.getElementById('summary-section');
    const recommendationSection = document.getElementById('recommendation-section');
    
    if (!table || !tbody || !emptyState) return;
    
    // Clear existing content
    const thead = table.querySelector('thead tr');
    while (thead.children.length > 1) {
        thead.removeChild(thead.lastChild);
    }
    tbody.innerHTML = '';
    
    if (comparisonList.length === 0) {
        emptyState.style.display = 'block';
        if (summarySection) summarySection.style.display = 'none';
        if (recommendationSection) recommendationSection.style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    if (summarySection) summarySection.style.display = 'block';
    if (recommendationSection) recommendationSection.style.display = 'block';
    
    // Add college headers
    comparisonList.forEach(college => {
        const th = document.createElement('th');
        th.className = 'compare-college-header';
        th.innerHTML = `
            <h4>${college.name}</h4>
            <p><i class="fas fa-map-marker-alt"></i> ${college.location}</p>
            <button class="remove-college" onclick="removeFromCompare(${college.id})">
                <i class="fas fa-times"></i> Remove
            </button>
        `;
        thead.appendChild(th);
    });
    
    // Add empty headers if less than 4 colleges
    for (let i = comparisonList.length; i < 4; i++) {
        const th = document.createElement('th');
        th.className = 'compare-college-header';
        th.innerHTML = `
            <h4>Add College</h4>
            <p>Select from list to compare</p>
            <a href="/colleges.html" class="btn" style="padding: 0.3rem 0.8rem; font-size: 0.9rem;">
                <i class="fas fa-plus"></i> Add
            </a>
        `;
        thead.appendChild(th);
    }
    
    // Comparison criteria
    const criteria = [
        { label: 'Rating', key: 'rating', suffix: '/5', type: 'number' },
        { label: 'Established Year', key: 'established', type: 'number' },
        { label: 'Accreditation', key: 'accreditation' },
        { label: 'Annual Fees', key: 'fees', type: 'currency' },
        { label: 'Placement Rate', key: 'placement', type: 'percentage' },
        { label: 'Average Package', key: 'avgPackage', type: 'currency' },
        { label: 'Highest Package', key: 'highestPackage', type: 'currency' },
        { label: 'Top Courses', key: 'courses', isArray: true, maxItems: 3 },
        { label: 'Key Features', key: 'features', isArray: true, maxItems: 3 }
    ];
    
    // Add comparison rows
    criteria.forEach(criterion => {
        const row = document.createElement('tr');
        const criteriaCell = document.createElement('td');
        criteriaCell.className = 'criteria-header';
        criteriaCell.textContent = criterion.label;
        row.appendChild(criteriaCell);
        
        comparisonList.forEach(college => {
            const cell = document.createElement('td');
            let value = college[criterion.key];
            
            if (criterion.isArray && Array.isArray(value)) {
                value = value.slice(0, criterion.maxItems || 3).join(', ');
            }
            
            if (criterion.suffix) {
                value += criterion.suffix;
            }
            
            cell.textContent = value;
            
            // Highlight best values
            if (criterion.type === 'number' || criterion.type === 'currency' || criterion.type === 'percentage') {
                const values = comparisonList.map(c => {
                    let val = c[criterion.key];
                    if (criterion.key === 'rating') return parseFloat(val);
                    if (criterion.key === 'placement') return parseFloat(val);
                    if (criterion.key === 'fees' || criterion.key === 'avgPackage' || criterion.key === 'highestPackage') {
                        return parseFloat(val.replace(/[^0-9.]/g, ''));
                    }
                    return val;
                });
                
                const isBest = criterion.key === 'rating' || criterion.key === 'placement' || 
                              criterion.key === 'avgPackage' || criterion.key === 'highestPackage';
                
                if (isBest && Math.max(...values) === values[comparisonList.indexOf(college)]) {
                    cell.style.color = 'var(--success)';
                    cell.style.fontWeight = 'bold';
                } else if (criterion.key === 'fees' && Math.min(...values) === values[comparisonList.indexOf(college)]) {
                    cell.style.color = 'var(--success)';
                    cell.style.fontWeight = 'bold';
                }
            }
            
            row.appendChild(cell);
        });
        
        // Fill empty cells
        for (let i = comparisonList.length; i < 4; i++) {
            const emptyCell = document.createElement('td');
            emptyCell.textContent = '-';
            row.appendChild(emptyCell);
        }
        
        tbody.appendChild(row);
    });
    
    // Update summary and recommendation
    updateComparisonSummary();
}

function updateComparisonSummary() {
    if (comparisonList.length === 0) return;
    
    // Find best values
    const bestRating = Math.max(...comparisonList.map(c => c.rating));
    const lowestFees = Math.min(...comparisonList.map(c => parseFloat(c.fees.replace(/[^0-9.]/g, ''))));
    const highestPlacement = Math.max(...comparisonList.map(c => parseFloat(c.placement)));
    const bestPackage = Math.max(...comparisonList.map(c => parseFloat(c.avgPackage.replace(/[^0-9.]/g, ''))));
    
    // Find college with best rating
    const bestCollege = comparisonList.reduce((best, current) => 
        current.rating > best.rating ? current : best
    );
    
    // Update summary
    const bestRatingEl = document.getElementById('best-rating');
    const lowestFeesEl = document.getElementById('lowest-fees');
    const highestPlacementEl = document.getElementById('highest-placement');
    const bestPackageEl = document.getElementById('best-package');
    const recommendedCollegeEl = document.getElementById('recommended-college');
    const recommendationReasonEl = document.getElementById('recommendation-reason');
    
    if (bestRatingEl) bestRatingEl.textContent = `${bestRating}/5 ⭐`;
    if (lowestFeesEl) lowestFeesEl.textContent = `₹${lowestFees.toLocaleString()}/year`;
    if (highestPlacementEl) highestPlacementEl.textContent = `${highestPlacement}%`;
    if (bestPackageEl) bestPackageEl.textContent = `₹${bestPackage.toLocaleString()} LPA`;
    
    if (recommendedCollegeEl) recommendedCollegeEl.textContent = bestCollege.name;
    if (recommendationReasonEl) {
        recommendationReasonEl.textContent = `Based on overall rating (${bestCollege.rating}/5), placement rate (${bestCollege.placement}), and student reviews, ${bestCollege.name} offers the best value for your investment.`;
    }
}

function addMoreColleges() {
    window.location.href = '/colleges.html';
}

function clearComparison() {
    clearAllComparisons();
}

function printComparison() {
    window.print();
}

function saveComparison() {
    showNotification('Comparison saved as PDF!', 'info');
    // In a real app, this would generate and download a PDF
}

function viewRecommendedCollege() {
    if (comparisonList.length === 0) return;
    const bestCollege = comparisonList.reduce((best, current) => 
        current.rating > best.rating ? current : best
    );
    viewCollegeDetails(bestCollege.id);
}

// Dashboard Functions
function viewSavedColleges() {
    showNotification('Showing your saved colleges', 'info');
    // In a real app, this would navigate to saved colleges page
}

function viewApplicationStatus() {
    showNotification('Showing application status', 'info');
    // In a real app, this would navigate to applications page
}

function viewRecommendations() {
    showNotification('Showing personalized recommendations', 'info');
    // In a real app, this would navigate to recommendations page
}

function viewProfile() {
    showNotification('Opening profile settings', 'info');
    // In a real app, this would navigate to profile page
}

// General Functions
function saveCollege(collegeId) {
    // In a real app, this would save to user's account
    showNotification('College saved to your favorites!');
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        showNotification('Logged out successfully!', 'info');
        // In a real app, this would redirect to login page
        setTimeout(() => {
            window.location.href = '/index.html';
        }, 1500);
    }
}

// Page Initialization
function initPage() {
    setActiveNav();
    updateComparisonCount();
    
    const path = window.location.pathname;
    
    if (path.includes('colleges.html')) {
        renderColleges();
    } else if (path.includes('compare.html')) {
        renderComparisonTable();
    } else if (path.includes('student_dashboard.html')) {
        // Dashboard already initialized with HTML
    } else if (path.includes('index.html') || path === '/') {
        // Home page
        setTimeout(() => {
            showNotification('Welcome to EduSelect Pro! Start exploring colleges now.', 'info');
        }, 1000);
    }
}

          