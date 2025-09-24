function calculateBreakdown() {
    // Get 24 hour input price
    const price24hr = parseFloat(document.getElementById('price24hr').value) || 0;
    
    // Save to localStorage
    localStorage.setItem('fullDayCalc_price24hr', price24hr);
    
    // Calculate base price after removing 5% GST
    const gstRate = 0.05;
    const base24hr = price24hr / (1 + gstRate);
    
    // Calculate breakdown percentages
    const price3hr = base24hr * 0.40;  // 40% of 24hr
    const price6hr = base24hr * 0.60;  // 60% of 24hr
    const price12hr = base24hr * 0.80; // 80% of 24hr
    
    // Update results
    document.getElementById('result3hr').textContent = `₹${price3hr.toFixed(2)}`;
    document.getElementById('result6hr').textContent = `₹${price6hr.toFixed(2)}`;
    document.getElementById('result12hr').textContent = `₹${price12hr.toFixed(2)}`;
    document.getElementById('base24hr').textContent = `₹${base24hr.toFixed(2)}`;
}

function openHourlyCalculator() {
    window.open('../index.html', '_blank');
}

// Load saved data on page load
window.addEventListener('load', function() {
    const saved24hr = localStorage.getItem('fullDayCalc_price24hr');
    if (saved24hr) {
        document.getElementById('price24hr').value = saved24hr;
    }
});