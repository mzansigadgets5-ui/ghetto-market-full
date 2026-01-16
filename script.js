// Ghetto Market JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Ghetto Market loaded!');
    
    // Login Button
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            alert('Login feature coming soon! For demo: Use email: student@campus.co.za');
        });
    }
    
    // Start Order Button
    const startOrderBtn = document.getElementById('startOrderBtn');
    if (startOrderBtn) {
        startOrderBtn.addEventListener('click', function() {
            document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Payment Options Selection
    const paymentOptions = document.querySelectorAll('.payment-option');
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            paymentOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Form Submission
    const submitBtn = document.querySelector('.btn-submit');
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const campus = document.getElementById('campus').value;
            const items = document.getElementById('items').value;
            
            if (!name || !campus || !items) {
                alert('Please fill in all fields');
                return;
            }
            
            const selectedPayment = document.querySelector('.payment-option.active span').textContent;
            
            alert(`Order submitted successfully!\n\nName: ${name}\nCampus: ${campus}\nPayment: ${selectedPayment}\n\nWe'll shop your items and send you the total price for approval.`);
            
            // Reset form
            document.getElementById('name').value = '';
            document.getElementById('campus').value = '';
            document.getElementById('items').value = '';
            
            // Scroll to dashboard
            setTimeout(() => {
                document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
            }, 1000);
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Demo: Auto-select first payment option
    if (paymentOptions.length > 0) {
        paymentOptions[0].classList.add('active');
    }
    
    // Console greeting
    console.log('🚀 Ghetto Market - Campus Delivery Service');
    console.log('📞 Contact: hello@ghettomarket.co.za');
    console.log('📍 Serving: Turfloop Campus Students');
});
