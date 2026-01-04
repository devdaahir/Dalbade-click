// Profile JavaScript - Dalbade Click

document.addEventListener('DOMContentLoaded', function() {
    // Initialize profile page
    initProfilePage();
    
    // Load user profile data
    loadUserProfile();
    
    // Setup event listeners
    setupEventListeners();
});

function initProfilePage() {
    console.log('Profile page initialized');
    
    // Add animation to profile elements
    animateProfileElements();
    
    // Initialize skill bars animation
    animateSkillBars();
}

function loadUserProfile() {
    // In a real application, this would fetch data from your backend API
    console.log('Loading user profile data...');
    
    // Simulate API call
    setTimeout(() => {
        updateProfileUI({
            name: 'John Doe',
            title: 'Senior Full-Stack Developer',
            email: 'john.doe@dalbadeclick.com',
            location: 'San Francisco, CA',
            phone: '+1 (555) 123-4567',
            joinedDate: 'January 15, 2023',
            bio: 'Passionate full-stack developer with 5+ years of experience building modern web applications. Love working with JavaScript, React, Node.js, and modern frameworks. Always eager to learn new technologies and solve challenging problems.',
            clicks: 1234,
            projects: 567,
            following: 89,
            followers: 123
        });
    }, 500);
}

function updateProfileUI(userData) {
    // Update profile header
    document.querySelector('.profile-name').textContent = userData.name;
    document.querySelector('.profile-title').textContent = userData.title;
    
    // Update stats
    const statItems = document.querySelectorAll('.stat-item');
    statItems[0].querySelector('strong').textContent = userData.clicks.toLocaleString();
    statItems[1].querySelector('strong').textContent = userData.projects;
    statItems[2].querySelector('strong').textContent = userData.following;
    statItems[3].querySelector('strong').textContent = userData.followers;
    
    // Update about section
    document.querySelector('.about-text').textContent = userData.bio;
    
    // Update user dropdown name
    const userNameElement = document.querySelector('.user-btn span');
    if (userNameElement) {
        userNameElement.textContent = userData.name;
    }
    
    console.log('Profile UI updated with user data');
}

function setupEventListeners() {
    // Edit Profile Button
    const editProfileBtn = document.querySelector('.btn-primary');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openEditProfileModal();
        });
    }
    
    // Share Profile Button
    const shareProfileBtn = document.querySelectorAll('.btn-secondary')[0];
    if (shareProfileBtn) {
        shareProfileBtn.addEventListener('click', function(e) {
            e.preventDefault();
            shareProfile();
        });
    }
    
    // Message Button
    const messageBtn = document.querySelectorAll('.btn-secondary')[1];
    if (messageBtn) {
        messageBtn.addEventListener('click', function(e) {
            e.preventDefault();
            sendMessage();
        });
    }
    
    // Edit buttons in cards
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.profile-card');
            const cardTitle = card.querySelector('h3').textContent;
            openEditSectionModal(cardTitle);
        });
    });
    
    // Change Avatar Button
    const changeAvatarBtn = document.querySelector('.change-avatar-btn');
    if (changeAvatarBtn) {
        changeAvatarBtn.addEventListener('click', function(e) {
            e.preventDefault();
            changeAvatar();
        });
    }
    
    // Change Cover Button
    const changeCoverBtn = document.querySelector('.change-cover-btn');
    if (changeCoverBtn) {
        changeCoverBtn.addEventListener('click', function(e) {
            e.preventDefault();
            changeCover();
        });
    }
    
    // Social Links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.querySelector('span').textContent;
            alert(`Would navigate to ${platform} profile in a real application`);
        });
    });
    
    // View All Projects Link
    const viewAllLink = document.querySelector('.view-all');
    if (viewAllLink) {
        viewAllLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Would show all projects in a real application');
        });
    }
    
    // Project Cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            const projectName = this.querySelector('h4').textContent;
            openProjectDetails(projectName);
        });
    });
}

function openEditProfileModal() {
    // Create modal HTML
    const modalHTML = `
        <div class="modal-overlay" id="editProfileModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-user-edit"></i> Edit Profile</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="editProfileForm">
                        <div class="form-group">
                            <label for="editName">Full Name</label>
                            <input type="text" id="editName" value="John Doe" required>
                        </div>
                        <div class="form-group">
                            <label for="editTitle">Professional Title</label>
                            <input type="text" id="editTitle" value="Senior Full-Stack Developer" required>
                        </div>
                        <div class="form-group">
                            <label for="editBio">Bio</label>
                            <textarea id="editBio" rows="4" required>Passionate full-stack developer with 5+ years of experience building modern web applications. Love working with JavaScript, React, Node.js, and modern frameworks.</textarea>
                        </div>
                        <div class="form-group">
                            <label for="editLocation">Location</label>
                            <input type="text" id="editLocation" value="San Francisco, CA" required>
                        </div>
                        <div class="form-group">
                            <label for="editEmail">Email</label>
                            <input type="email" id="editEmail" value="john.doe@dalbadeclick.com" required>
                        </div>
                        <div class="form-group">
                            <label for="editPhone">Phone</label>
                            <input type="tel" id="editPhone" value="+1 (555) 123-4567" required>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary cancel-btn">Cancel</button>
                    <button class="btn btn-primary save-btn">Save Changes</button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add modal styles
    addModalStyles();
    
    // Setup modal event listeners
    const modal = document.getElementById('editProfileModal');
    const closeBtn = modal.querySelector('.modal-close');
    const cancelBtn = modal.querySelector('.cancel-btn');
    const saveBtn = modal.querySelector('.save-btn');
    const form = document.getElementById('editProfileForm');
    
    // Close modal functions
    function closeModal() {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Save button click
    saveBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (form.checkValidity()) {
            // Get form values
            const formData = {
                name: document.getElementById('editName').value,
                title: document.getElementById('editTitle').value,
                bio: document.getElementById('editBio').value,
                location: document.getElementById('editLocation').value,
                email: document.getElementById('editEmail').value,
                phone: document.getElementById('editPhone').value
            };
            
            // Update UI
            updateProfileUI(formData);
            
            // Show success message
            showNotification('Profile updated successfully!', 'success');
            
            // Close modal
            closeModal();
        } else {
            form.reportValidity();
        }
    });
    
    // Animate modal in
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

function addModalStyles() {
    const styles = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .modal-content {
            width: 90%;
            max-width: 600px;
            max-height: 90vh;
            overflow-y: auto;
            border-radius: 20px;
            animation: modalSlideIn 0.3s ease;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 25px;
            border-bottom: 1px solid;
        }
        
        .modal-header h3 {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 1.5rem;
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: inherit;
            transition: transform 0.3s ease;
        }
        
        .modal-close:hover {
            transform: rotate(90deg);
        }
        
        .modal-body {
            padding: 25px;
        }
        
        .modal-footer {
            padding: 25px;
            border-top: 1px solid;
            display: flex;
            justify-content: flex-end;
            gap: 15px;
        }
        
        .modal-body .form-group {
            margin-bottom: 20px;
        }
        
        .modal-body label {
            display: block;
            margin-bottom: 8px;
            font-weight: 500;
        }
        
        .modal-body input,
        .modal-body textarea {
            width: 100%;
            padding: 12px 15px;
            border: 2px solid;
            border-radius: 10px;
            font-family: 'Poppins', sans-serif;
            font-size: 1rem;
            transition: all 0.3s ease;
            background: transparent;
        }
        
        .modal-body input:focus,
        .modal-body textarea:focus {
            outline: none;
            border-color: #FFDE05;
        }
        
        /* Light Mode Modal Styles */
        body.light-mode .modal-content {
            background-color: #000000;
            color: #FFDE05;
            border: 1px solid rgba(255, 222, 5, 0.3);
        }
        
        body.light-mode .modal-header,
        body.light-mode .modal-footer {
            border-color: rgba(255, 222, 5, 0.2);
        }
        
        body.light-mode .modal-body input,
        body.light-mode .modal-body textarea {
            color: #FFDE05;
            border-color: rgba(255, 222, 5, 0.3);
        }
        
        body.light-mode .modal-body input:focus,
        body.light-mode .modal-body textarea:focus {
            border-color: #FFDE05;
            box-shadow: 0 0 0 3px rgba(255, 222, 5, 0.1);
        }
        
        body.light-mode .modal-body input::placeholder,
        body.light-mode .modal-body textarea::placeholder {
            color: rgba(255, 222, 5, 0.5);
        }
        
        /* Dark Mode Modal Styles */
        body.dark-mode .modal-content {
            background-color: #ffffff;
            color: #000000;
            border: 1px solid rgba(255, 222, 5, 0.3);
        }
        
        body.dark-mode .modal-header,
        body.dark-mode .modal-footer {
            border-color: rgba(0, 0, 0, 0.2);
        }
        
        body.dark-mode .modal-body input,
        body.dark-mode .modal-body textarea {
            color: #000000;
            border-color: rgba(0, 0, 0, 0.3);
        }
        
        body.dark-mode .modal-body input:focus,
        body.dark-mode .modal-body textarea:focus {
            border-color: #FFDE05;
            box-shadow: 0 0 0 3px rgba(255, 222, 5, 0.1);
        }
        
        body.dark-mode .modal-body input::placeholder,
        body.dark-mode .modal-body textarea::placeholder {
            color: rgba(0, 0, 0, 0.5);
        }
        
        /* Animation */
        @keyframes modalSlideIn {
            from {
                transform: translateY(-50px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        
        /* Responsive Modal */
        @media (max-width: 768px) {
            .modal-content {
                width: 95%;
                margin: 10px;
            }
            
            .modal-header,
            .modal-body,
            .modal-footer {
                padding: 20px;
            }
            
            .modal-footer {
                flex-direction: column;
            }
            
            .modal-footer .btn {
                width: 100%;
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
}

function openEditSectionModal(sectionTitle) {
    alert(`Editing ${sectionTitle} - This would open an edit modal for the ${sectionTitle.toLowerCase()} section`);
}

function shareProfile() {
    if (navigator.share) {
        navigator.share({
            title: 'John Doe - Dalbade Click',
            text: 'Check out my profile on Dalbade Click!',
            url: window.location.href
        })
        .then(() => console.log('Profile shared successfully'))
        .catch(error => console.log('Error sharing:', error));
    } else {
        // Fallback for browsers that don't support Web Share API
        const profileUrl = window.location.href;
        navigator.clipboard.writeText(profileUrl)
            .then(() => {
                showNotification('Profile link copied to clipboard!', 'success');
            })
            .catch(() => {
                prompt('Copy this link to share:', profileUrl);
            });
    }
}

function sendMessage() {
    alert('This would open a messaging interface to send a direct message to John Doe');
}

function changeAvatar() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const img = document.querySelector('.avatar-img');
                img.src = event.target.result;
                showNotification('Profile picture updated successfully!', 'success');
            };
            reader.readAsDataURL(file);
        }
    };
    
    input.click();
}

function changeCover() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const img = document.querySelector('.cover-img');
                img.src = event.target.result;
                showNotification('Cover photo updated successfully!', 'success');
            };
            reader.readAsDataURL(file);
        }
    };
    
    input.click();
}

function openProjectDetails(projectName) {
    alert(`Viewing details for project: ${projectName}\n\nThis would navigate to the project details page in a real application`);
}

function animateProfileElements() {
    const elements = document.querySelectorAll('.profile-card, .profile-stats .stat-item');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100 * index);
    });
}

function animateSkillBars() {
    const skillProgresses = document.querySelectorAll('.skill-progress');
    
    skillProgresses.forEach(progress => {
        const width = progress.style.width;
        progress.style.width = '0';
        
        setTimeout(() => {
            progress.style.width = width;
        }, 300);
    });
}

function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Set icon based on type
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'warning') icon = 'fa-exclamation-circle';
    if (type === 'error') icon = 'fa-times-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    const styles = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 15px;
            z-index: 3000;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
            max-width: 350px;
        }
        
        .notification i {
            font-size: 1.3rem;
        }
        
        .notification span {
            flex: 1;
            font-weight: 500;
        }
        
        .notification-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: inherit;
            opacity: 0.7;
            transition: opacity 0.3s ease;
        }
        
        .notification-close:hover {
            opacity: 1;
        }
        
        .notification.success { background-color: rgba(0, 255, 0, 0.1); color: #00b300; border-left: 4px solid #00b300; }
        .notification.warning { background-color: rgba(255, 165, 0, 0.1); color: #ffa500; border-left: 4px solid #ffa500; }
        .notification.error { background-color: rgba(255, 0, 0, 0.1); color: #ff3860; border-left: 4px solid #ff3860; }
        .notification.info { background-color: rgba(255, 222, 5, 0.1); color: #FFDE05; border-left: 4px solid #FFDE05; }
        
        /* Light mode notification adjustments */
        body.light-mode .notification {
            background-color: rgba(0, 0, 0, 0.9) !important;
        }
        
        /* Dark mode notification adjustments */
        body.dark-mode .notification {
            background-color: rgba(255, 255, 255, 0.9) !important;
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100%);
            }
        }
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'notification-styles';
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 3000);
}

// Keyboard shortcuts for profile page
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + E to edit profile
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        const editBtn = document.querySelector('.btn-primary');
        if (editBtn) editBtn.click();
    }
    
    // Ctrl/Cmd + S to share profile
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        const shareBtn = document.querySelectorAll('.btn-secondary')[0];
        if (shareBtn) shareBtn.click();
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        const modal = document.querySelector('.modal-overlay');
        if (modal) {
            const closeBtn = modal.querySelector('.modal-close');
            if (closeBtn) closeBtn.click();
        }
    }
});