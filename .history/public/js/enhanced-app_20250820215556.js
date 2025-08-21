// enhanced-app.js - Additional functionality
document.addEventListener('DOMContentLoaded', function() {
  // Category filtering
  const categoryButtons = document.querySelectorAll('.category-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  
  if (categoryButtons.length > 0) {
    categoryButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => {
          btn.classList.remove('text-indigo-600', 'dark:text-indigo-400', 'border-indigo-600');
          btn.classList.add('text-gray-600', 'dark:text-gray-300');
        });
        
        // Add active class to clicked button
        this.classList.remove('text-gray-600', 'dark:text-gray-300');
        this.classList.add('text-indigo-600', 'dark:text-indigo-400', 'border-indigo-600');
        
        // Filter portfolio items if on portfolio page
        if (portfolioItems.length > 0) {
          const category = this.textContent.trim();
          
          portfolioItems.forEach(item => {
            if (category === 'All Categories' || item.getAttribute('data-category') === category) {
              item.style.display = 'block';
            } else {
              item.style.display = 'none';
            }
          });
        }
      });
    });
  }
  
  // Profile dropdown functionality
  const profileButton = document.getElementById('profileButton');
  const profileDropdown = document.getElementById('profileDropdown');
  
  if (profileButton && profileDropdown) {
    profileButton.addEventListener('click', function(e) {
      e.stopPropagation();
      profileDropdown.classList.toggle('hidden');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
      if (!profileButton.contains(e.target) && !profileDropdown.contains(e.target)) {
        profileDropdown.classList.add('hidden');
      }
    });
  }
  
  // Mobile menu functionality
  const mobileMenuButton = document.getElementById('mobileMenuButton');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
      
      // Change the icon based on menu state
      const icon = mobileMenuButton.querySelector('i');
      if (mobileMenu.classList.contains('hidden')) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      } else {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      }
    });
  }
  
  // Search functionality
  const searchInput = document.querySelector('input[type="text"][placeholder*="Search"]');
  const searchButton = document.querySelector('button:has(.fa-search)');
  
  if (searchInput && searchButton) {
    searchButton.addEventListener('click', function() {
      performSearch(searchInput.value);
    });
    
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        performSearch(searchInput.value);
      }
    });
  }
  
  function performSearch(query) {
    if (query.trim() !== '') {
      // In a real implementation, this would search your database
      // For now, redirect to search results page with query parameter
      window.location.href = `search.html?q=${encodeURIComponent(query)}`;
    }
  }
});