// Order tracking JavaScript file for PixelStudio website

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Order tracking form
    const orderTrackingForm = document.getElementById('orderTrackingForm');
    
    if (orderTrackingForm) {
        orderTrackingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get the order ID from the form
            const orderId = document.getElementById('orderId').value;
            
            // Simple validation
            if (!orderId) {
                alert('Please enter an order ID');
                return;
            }
            
            // In a real implementation, this would query Firebase for the order status
            // For demonstration purposes, we'll simulate a response
            trackOrder(orderId);
        });
    }
    
    console.log('Order tracking initialized');
});

// Function to track an order
function trackOrder(orderId) {
    // Show loading indicator
    const trackingResult = document.getElementById('trackingResult');
    trackingResult.innerHTML = '<p>Searching for order...</p>';
    
    // In a real implementation, this would query Firebase for the order
    // For demonstration purposes, we'll simulate a response after a delay
    setTimeout(() => {
        // Simulate different order statuses
        const statuses = ['Pending', 'Approved', 'Completed'];
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        
        // Display the order status
        displayOrderStatus(orderId, status);
    }, 1000);
}

// Function to display order status
function displayOrderStatus(orderId, status) {
    const trackingResult = document.getElementById('trackingResult');
    
    // Create status message based on order status
    let statusMessage = '';
    let statusClass = '';
    
    switch(status) {
        case 'Pending':
            statusMessage = 'Your order is currently being reviewed by our design team. We will update you once the work begins.';
            statusClass = 'bg-yellow-100 text-yellow-800';
            break;
        case 'Approved':
            statusMessage = 'Your order has been approved and our team is working on your design. We will contact you soon with updates.';
            statusClass = 'bg-blue-100 text-blue-800';
            break;
        case 'Completed':
            statusMessage = 'Your order has been completed! Our team will be in touch with you to deliver your designs.';
            statusClass = 'bg-green-100 text-green-800';
            break;
        default:
            statusMessage = 'Order not found. Please check your order ID and try again.';
            statusClass = 'bg-red-100 text-red-800';
    }
    
    // Display the result
    trackingResult.innerHTML = `
        <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <h3 class="text-xl font-bold mb-4">Order Status</h3>
            <div class="flex items-center mb-4">
                <span class="font-bold mr-2">Order ID:</span>
                <span>${orderId}</span>
            </div>
            <div class="flex items-center mb-4">
                <span class="font-bold mr-2">Status:</span>
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClass}">
                    ${status}
                </span>
            </div>
            <p class="mb-4">${statusMessage}</p>
            <p>If you have any questions about your order, please <a href="contact.html" class="text-indigo-600 dark:text-indigo-400 hover:underline">contact us</a>.</p>
        </div>
    `;
}

// Function to query Firebase for order status (real implementation)
function queryOrderStatus(orderId) {
    // In a real implementation, this would query Firebase for the order
    /*
    const db = window.firebaseDB;
    db.collection('orders').doc(orderId).get()
    .then(doc => {
        if (doc.exists) {
            const orderData = doc.data();
            displayOrderStatus(orderId, orderData.status);
        } else {
            displayOrderStatus(orderId, 'Not Found');
        }
    })
    .catch(error => {
        console.error('Error getting order:', error);
        displayOrderStatus(orderId, 'Error');
    });
    */
}

// Export functions for use in other scripts if needed
window.trackOrder = trackOrder;