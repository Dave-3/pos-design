/**
 * FoodPoint POS System - Core JavaScript Library
 * Centralized functionality for the restaurant POS system
 */

// Global application state
window.FoodPointPOS = {
    currentUser: {
        name: 'Antonio Erlangga',
        role: 'Manager',
        email: 'antonio@foodpoint.com'
    },
    currentLocation: {
        name: 'Bounty Catch Branch 1',
        address: 'Indah Kapuk Beach, Jakarta'
    },
    currentModule: 'dashboard',
    cart: [],
    orders: [],
    products: [],
    customers: [],
    
    // Utility functions
    utils: {
        formatCurrency: function(amount) {
            return new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR'
            }).format(amount);
        },
        
        formatDate: function(date) {
            return new Intl.DateTimeFormat('id-ID', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            }).format(new Date(date));
        },
        
        generateId: function() {
            return Math.random().toString(36).substr(2, 9);
        },
        
        showNotification: function(message, type = 'info') {
            // Remove existing notifications
            const existingNotifications = document.querySelectorAll('.foodpoint-notification');
            existingNotifications.forEach(notification => notification.remove());
            
            // Create new notification
            const notification = document.createElement('div');
            notification.className = `foodpoint-notification fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 max-w-sm ${
                type === 'success' ? 'bg-green-500 text-white' :
                type === 'error' ? 'bg-red-500 text-white' :
                type === 'warning' ? 'bg-yellow-500 text-gray-900' :
                'bg-blue-500 text-white'
            }`;
            
            notification.innerHTML = `
                <div class="flex items-center">
                    <i class="fas ${
                        type === 'success' ? 'fa-check-circle' :
                        type === 'error' ? 'fa-exclamation-circle' :
                        type === 'warning' ? 'fa-exclamation-triangle' :
                        'fa-info-circle'
                    } mr-2"></i>
                    <span>${message}</span>
                    <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Auto-remove after 5 seconds
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 5000);
        },
        
        debounce: function(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },
        
        validateEmail: function(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        },
        
        validatePhone: function(phone) {
            const re = /^[\+]?[1-9][\d]{0,15}$/;
            return re.test(phone.replace(/\s/g, ''));
        },
        
        sanitizeInput: function(input) {
            const div = document.createElement('div');
            div.textContent = input;
            return div.innerHTML;
        }
    },
    
    // API simulation functions
    api: {
        baseUrl: '/api/v1',
        
        request: async function(endpoint, options = {}) {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 700));
            
            // Simulate API responses for demo purposes
            const mockResponses = {
                '/orders': window.ordersData || [],
                '/products': window.productsData || [],
                '/customers': window.customersData || [],
                '/staff': window.staffData || []
            };
            
            if (mockResponses[endpoint]) {
                return {
                    success: true,
                    data: mockResponses[endpoint],
                    message: 'Data retrieved successfully'
                };
            }
            
            return {
                success: true,
                data: null,
                message: 'API endpoint not implemented in demo'
            };
        },
        
        get: function(endpoint) {
            return this.request(endpoint, { method: 'GET' });
        },
        
        post: function(endpoint, data) {
            return this.request(endpoint, { method: 'POST', body: JSON.stringify(data) });
        },
        
        put: function(endpoint, data) {
            return this.request(endpoint, { method: 'PUT', body: JSON.stringify(data) });
        },
        
        delete: function(endpoint) {
            return this.request(endpoint, { method: 'DELETE' });
        }
    },
    
    // Event system for component communication
    events: {
        listeners: {},
        
        on: function(event, callback) {
            if (!this.listeners[event]) {
                this.listeners[event] = [];
            }
            this.listeners[event].push(callback);
        },
        
        off: function(event, callback) {
            if (!this.listeners[event]) return;
            this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
        },
        
        emit: function(event, data) {
            if (!this.listeners[event]) return;
            this.listeners[event].forEach(callback => callback(data));
        }
    },
    
    // Local storage helpers
    storage: {
        set: function(key, value) {
            try {
                localStorage.setItem(`foodpoint_${key}`, JSON.stringify(value));
                return true;
            } catch (e) {
                console.error('Failed to save to localStorage:', e);
                return false;
            }
        },
        
        get: function(key) {
            try {
                const item = localStorage.getItem(`foodpoint_${key}`);
                return item ? JSON.parse(item) : null;
            } catch (e) {
                console.error('Failed to read from localStorage:', e);
                return null;
            }
        },
        
        remove: function(key) {
            try {
                localStorage.removeItem(`foodpoint_${key}`);
                return true;
            } catch (e) {
                console.error('Failed to remove from localStorage:', e);
                return false;
            }
        },
        
        clear: function() {
            try {
                Object.keys(localStorage).forEach(key => {
                    if (key.startsWith('foodpoint_')) {
                        localStorage.removeItem(key);
                    }
                });
                return true;
            } catch (e) {
                console.error('Failed to clear localStorage:', e);
                return false;
            }
        }
    },
    
    // Initialize the application
    init: function() {
        console.log('FoodPoint POS System initialized');
        
        // Load user session if exists
        const userSession = this.storage.get('user_session');
        if (userSession) {
            this.currentUser = userSession.user;
            this.currentLocation = userSession.location;
        }
        
        // Set up global error handling
        window.addEventListener('error', (event) => {
            console.error('Global error:', event.error);
            this.utils.showNotification('An unexpected error occurred', 'error');
        });
        
        // Set up unhandled promise rejection handling
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            this.utils.showNotification('An unexpected error occurred', 'error');
        });
        
        // Emit initialization complete event
        this.events.emit('app:initialized', {
            user: this.currentUser,
            location: this.currentLocation
        });
    }
};

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    window.FoodPointPOS.init();
});

// Export for module systems (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = window.FoodPointPOS;
}
