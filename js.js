// Contact form and message handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const messageBox = document.getElementById('messageBox');
    
    // Initialize messages array in localStorage if it doesn't exist
    if (!localStorage.getItem('contactMessages')) {
        localStorage.setItem('contactMessages', JSON.stringify([]));
    }
    
    // Display existing messages on page load
    displayMessages();
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Form validation
            if (!validateForm()) {
                return;
            }
            
            // Create message object
            const messageData = {
                id: Date.now(), // Unique ID for each message
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                mobile: document.getElementById('mobile').value,
                address: document.getElementById('address').value,
                message: document.getElementById('message').value,
                date: new Date().toLocaleString()
            };
            
            // Save to localStorage
            saveMessage(messageData);
            
            // Display the new message
            displayMessages();
            
            // Clear the form
            contactForm.reset();
            
            // Show success notification
            showNotification('Message sent successfully!');
        });
    }
    
    // Add form validation event listeners
    if (document.getElementById('email')) {
        document.getElementById('email').addEventListener('blur', function() {
            validateEmail(this.value);
        });
    }
    
    if (document.getElementById('mobile')) {
        document.getElementById('mobile').addEventListener('blur', function() {
            validateMobile(this.value);
        });
    }
  });
  
  // Function to validate the entire form
  function validateForm() {
    const email = document.getElementById('email').value;
    const mobile = document.getElementById('mobile').value;
    
    return validateEmail(email) && validateMobile(mobile);
  }
  
  // Function to validate email
  function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailError = document.getElementById('emailError');
    
    if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid email address';
        document.getElementById('email').classList.add('invalid');
        return false;
    } else {
        emailError.textContent = '';
        document.getElementById('email').classList.remove('invalid');
        return true;
    }
  }
  
  // Function to validate mobile number
  function validateMobile(mobile) {
    const mobileRegex = /^\d{10}$/;
    const mobileError = document.getElementById('mobileError');
    
    if (!mobileRegex.test(mobile)) {
        mobileError.textContent = 'Please enter a valid 10-digit mobile number';
        document.getElementById('mobile').classList.add('invalid');
        return false;
    } else {
        mobileError.textContent = '';
        document.getElementById('mobile').classList.remove('invalid');
        return true;
    }
  }
  
  // Function to save message to localStorage
  function saveMessage(messageData) {
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    messages.unshift(messageData); // Add new message at the beginning
    localStorage.setItem('contactMessages', JSON.stringify(messages));
  }
  
  // Function to display all messages
  function displayMessages() {
    const messageBox = document.getElementById('messageBox');
    if (!messageBox) return;
    
    // Clear current messages
    messageBox.innerHTML = '';
    
    // Get messages from localStorage
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    
    if (messages.length === 0) {
        messageBox.innerHTML = '<p class="no-messages">No messages yet.</p>';
        return;
    }
    
    // Display each message
    messages.forEach(data => {
        const messageElement = createMessageElement(data);
        messageBox.appendChild(messageElement);
    });
  }
  
  // Function to create message element
  function createMessageElement(data) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message-item';
    messageDiv.innerHTML = `
        <div class="message-header">
            <strong>${escapeHtml(data.name)}</strong>
            <span class="message-date">${data.date}</span>
        </div>
        <div class="message-content">
            <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
            <p><strong>Mobile:</strong> ${escapeHtml(data.mobile)}</p>
            <p><strong>Address:</strong> ${escapeHtml(data.address)}</p>
            <p><strong>Message:</strong> ${escapeHtml(data.message)}</p>
        </div>
    `;
    return messageDiv;
  }
  
  // Helper function to escape HTML and prevent XSS
  function escapeHtml(unsafe) {
    if (!unsafe) return '';
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
  }
  
  // Function to show notification
  function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
  }
  
  // Navigation functionality
  document.addEventListener('DOMContentLoaded', function() {
    const nav = document.querySelector('nav');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
  });


  // script.js - Main page functionality
function addNewRow() {
    const tbody = document.querySelector('#academicTable tbody');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td contenteditable="true">Degree</td>
        <td contenteditable="true">Institution</td>
        <td contenteditable="true">Year</td>
        <td>
            <button onclick="editRow(this)">Edit</button>
            <button onclick="deleteRow(this)">Delete</button>
        </td>
    `;
    tbody.appendChild(newRow);
}

function editRow(button) {
    const row = button.parentElement.parentElement;
    const cells = row.getElementsByTagName('td');
    
    for (let i = 0; i < cells.length - 1; i++) {
        const isEditable = cells[i].getAttribute('contenteditable') === 'true';
        cells[i].setAttribute('contenteditable', !isEditable);
        cells[i].style.backgroundColor = isEditable ? '' : '#f0f0f0';
    }
    
    button.textContent = button.textContent === 'Edit' ? 'Save' : 'Edit';
}

function deleteRow(button) {
    if (confirm('Are you sure you want to delete this row?')) {
        button.parentElement.parentElement.remove();
    }
}