// Admin JavaScript file for PixelStudio website

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Admin authentication
    const auth = window.firebaseAuth;
    const db = window.firebaseDB;
    
    // Check if user is logged in
    auth.onAuthStateChanged(user => {
        if (!user) {
            // Redirect to login page if not authenticated
            window.location.href = '../index.html';
        } else {
            console.log('Admin authenticated:', user.email);
            // Load admin data
            loadAdminData();
        }
    });
    
    // Load admin data
    function loadAdminData() {
        loadOrders();
        loadPortfolioItems();
        loadServices();
    }
    
    // Load orders from Firestore
    function loadOrders() {
        const ordersTableBody = document.querySelector('#orders-tab tbody');
        if (!ordersTableBody) return;
        
        // Clear existing orders
        ordersTableBody.innerHTML = '';
        
        db.collection('orders')
            .orderBy('createdAt', 'desc')
            .onSnapshot(snapshot => {
                // Clear existing orders
                ordersTableBody.innerHTML = '';
                
                snapshot.forEach(doc => {
                    const order = doc.data();
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">${doc.id}</td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">${order.customerName || 'N/A'}</td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">${order.customerEmail || 'N/A'}</td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">${order.serviceId || 'N/A'}</td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                order.status === 'approved' ? 'bg-green-100 text-green-800' :
                                'bg-blue-100 text-blue-800'
                            }">
                                ${order.status || 'pending'}
                            </span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                            ${order.createdAt ? new Date(order.createdAt.toDate()).toLocaleDateString() : 'N/A'}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button class="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 mr-3">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 mr-3 approve-order" data-order-id="${doc.id}">
                                <i class="fas fa-check"></i>
                            </button>
                            <button class="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 delete-order" data-order-id="${doc.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    `;
                    ordersTableBody.appendChild(row);
                });
                
                // Add event listeners for approve and delete buttons
                document.querySelectorAll('.approve-order').forEach(button => {
                    button.addEventListener('click', function() {
                        const orderId = this.getAttribute('data-order-id');
                        updateOrderStatus(orderId, 'approved');
                    });
                });
                
                document.querySelectorAll('.delete-order').forEach(button => {
                    button.addEventListener('click', function() {
                        const orderId = this.getAttribute('data-order-id');
                        if (confirm('Are you sure you want to delete this order?')) {
                            deleteOrder(orderId);
                        }
                    });
                });
            }, error => {
                console.error('Error loading orders:', error);
            });
    }
    
    // Load portfolio items from Firestore
    function loadPortfolioItems() {
        const portfolioContainer = document.getElementById('portfolio-items');
        if (!portfolioContainer) return;
        
        db.collection('portfolio')
            .orderBy('date', 'desc')
            .onSnapshot(snapshot => {
                portfolioContainer.innerHTML = '';
                snapshot.forEach(doc => {
                    const item = doc.data();
                    const itemElement = document.createElement('div');
                    itemElement.className = 'bg-white dark:bg-gray-800 rounded-lg shadow p-4';
                    itemElement.innerHTML = `
                        <h3 class="text-lg font-bold mb-2">${item.title || 'Untitled'}</h3>
                        <p class="text-gray-600 dark:text-gray-300 mb-2">${item.description || 'No description'}</p>
                        <p class="text-gray-500 dark:text-gray-400 text-sm">Category: ${item.serviceType || 'Uncategorized'}</p>
                        <div class="mt-4 flex justify-end space-x-2">
                            <button class="edit-portfolio-item bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-md text-sm" data-id="${doc.id}">
                                Edit
                            </button>
                            <button class="delete-portfolio-item bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm" data-id="${doc.id}">
                                Delete
                            </button>
                        </div>
                    `;
                    portfolioContainer.appendChild(itemElement);
                });
                
                // Add event listeners for edit and delete buttons
                document.querySelectorAll('.edit-portfolio-item').forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        // In a real implementation, this would open an edit form
                        console.log('Edit portfolio item:', id);
                    });
                });
                
                document.querySelectorAll('.delete-portfolio-item').forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        if (confirm('Are you sure you want to delete this portfolio item?')) {
                            deletePortfolioItem(id);
                        }
                    });
                });
            }, error => {
                console.error('Error loading portfolio items:', error);
            });
    }
    
    // Load services from Firestore
    function loadServices() {
        const servicesContainer = document.getElementById('services-list');
        if (!servicesContainer) return;
        
        db.collection('services')
            .onSnapshot(snapshot => {
                servicesContainer.innerHTML = '';
                snapshot.forEach(doc => {
                    const service = doc.data();
                    const serviceElement = document.createElement('div');
                    serviceElement.className = 'bg-white dark:bg-gray-800 rounded-lg shadow p-4';
                    serviceElement.innerHTML = `
                        <h3 class="text-lg font-bold mb-2">${service.name || 'Unnamed Service'}</h3>
                        <p class="text-gray-600 dark:text-gray-300 mb-2">${service.description || 'No description'}</p>
                        <div class="mt-4 flex justify-end space-x-2">
                            <button class="edit-service bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-md text-sm" data-id="${doc.id}">
                                Edit
                            </button>
                            <button class="delete-service bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm" data-id="${doc.id}">
                                Delete
                            </button>
                        </div>
                    `;
                    servicesContainer.appendChild(serviceElement);
                });
                
                // Add event listeners for edit and delete buttons
                document.querySelectorAll('.edit-service').forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        // In a real implementation, this would open an edit form
                        console.log('Edit service:', id);
                    });
                });
                
                document.querySelectorAll('.delete-service').forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        if (confirm('Are you sure you want to delete this service?')) {
                            deleteService(id);
                        }
                    });
                });
            }, error => {
                console.error('Error loading services:', error);
            });
    }
    
    // Tab switching functionality for admin dashboard
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length > 0 && tabContents.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabName = button.getAttribute('data-tab');
                
                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => {
                    btn.classList.remove('text-indigo-600', 'dark:text-indigo-400', 'font-medium');
                    btn.classList.add('text-gray-500', 'dark:text-gray-400');
                });
                tabContents.forEach(content => content.classList.add('hidden'));
                
                // Add active class to clicked button
                button.classList.remove('text-gray-500', 'dark:text-gray-400');
                button.classList.add('text-indigo-600', 'dark:text-indigo-400', 'font-medium');
                
                // Show corresponding content
                const tabContent = document.getElementById(`${tabName}-tab`);
                if (tabContent) {
                    tabContent.classList.remove('hidden');
                }
            });
        });
    }
    
    // Order status update functionality
    const orderActionButtons = document.querySelectorAll('table button');
    
    orderActionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.querySelector('i').className;
            const orderId = this.closest('tr').cells[0].textContent;
            
            if (action.includes('fa-edit')) {
                // Edit order functionality
                console.log('Edit order:', orderId);
                // In a real implementation, this would open an edit form
            } else if (action.includes('fa-check')) {
                // Approve order functionality
                console.log('Approve order:', orderId);
                // In a real implementation, this would update the order status in Firebase
                updateOrderStatus(orderId, 'Approved');
            } else if (action.includes('fa-trash')) {
                // Delete order functionality
                console.log('Delete order:', orderId);
                // In a real implementation, this would delete the order from Firebase
                if (confirm('Are you sure you want to delete this order?')) {
                    deleteOrder(orderId);
                }
            }
        });
    });
    
    // Portfolio item management
    const addPortfolioItemButton = document.getElementById('addPortfolioItem');
    
    if (addPortfolioItemButton) {
        addPortfolioItemButton.addEventListener('click', function() {
            console.log('Add new portfolio item');
            // In a real implementation, this would open a form to add a new portfolio item
        });
    }
    
    // Service management
    const addServiceButton = document.getElementById('addService');
    
    if (addServiceButton) {
        addServiceButton.addEventListener('click', function() {
            console.log('Add new service');
            // In a real implementation, this would open a form to add a new service
        });
    }
    
    // Service option selection
    const serviceOptions = document.querySelectorAll('.service-option');
    
    serviceOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options
            serviceOptions.forEach(opt => {
                opt.classList.remove('border-indigo-500');
                opt.classList.add('border-gray-300', 'dark:border-gray-600');
            });
            
            // Add active class to clicked option
            this.classList.remove('border-gray-300', 'dark:border-gray-600');
            this.classList.add('border-indigo-500');
            
            // Check the radio button
            const radio = this.querySelector('input[type="radio"]');
            if (radio) {
                radio.checked = true;
            }
        });
    });
    
    console.log('Admin dashboard initialized');
});

// Function to update order status
function updateOrderStatus(orderId, status) {
    const db = window.firebaseDB;
    db.collection('orders').doc(orderId).update({
        status: status,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then(() => {
        console.log('Order status updated successfully');
        // Update the UI to reflect the new status
        updateOrderStatusInUI(orderId, status);
    })
    .catch(error => {
        console.error('Error updating order status:', error);
    });
}

// Function to delete an order
function deleteOrder(orderId) {
    const db = window.firebaseDB;
    db.collection('orders').doc(orderId).delete()
    .then(() => {
        console.log('Order deleted successfully');
        // Remove the order from the UI
        removeOrderFromUI(orderId);
    })
    .catch(error => {
        console.error('Error deleting order:', error);
    });
}

// Function to update order status in UI
function updateOrderStatusInUI(orderId, status) {
    // Find the order row in the table and update its status
    const orderRows = document.querySelectorAll('tbody tr');
    orderRows.forEach(row => {
        if (row.cells[0].textContent === orderId) {
            const statusCell = row.cells[4];
            statusCell.innerHTML = `<span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                status === 'Approved' ? 'bg-green-100 text-green-800' :
                'bg-blue-100 text-blue-800'
            }">${status}</span>`;
        }
    });
}

// Function to remove order from UI
function removeOrderFromUI(orderId) {
    // Find the order row in the table and remove it
    const orderRows = document.querySelectorAll('tbody tr');
    orderRows.forEach(row => {
        if (row.cells[0].textContent === orderId) {
            row.remove();
        }
    });
}

// Function to delete a portfolio item
function deletePortfolioItem(id) {
    const db = window.firebaseDB;
    db.collection('portfolio').doc(id).delete()
    .then(() => {
        console.log('Portfolio item deleted successfully');
    })
    .catch(error => {
        console.error('Error deleting portfolio item:', error);
    });
}

// Function to delete a service
function deleteService(id) {
    const db = window.firebaseDB;
    db.collection('services').doc(id).delete()
    .then(() => {
        console.log('Service deleted successfully');
    })
    .catch(error => {
        console.error('Error deleting service:', error);
    });
}

// Export functions for use in other scripts if needed
window.updateOrderStatus = updateOrderStatus;
window.deleteOrder = deleteOrder;