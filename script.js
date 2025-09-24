function calculatePricing() {
    // Get input values
    const price3hr = parseFloat(document.getElementById('price3hr').value) || 0;
    const price6hr = parseFloat(document.getElementById('price6hr').value) || 0;
    const price12hr = parseFloat(document.getElementById('price12hr').value) || 0;
    
    // Save to localStorage
    localStorage.setItem('hourlyCalc_price3hr', price3hr);
    localStorage.setItem('hourlyCalc_price6hr', price6hr);
    localStorage.setItem('hourlyCalc_price12hr', price12hr);
    
    // Calculate base pricing after removing 5% GST
    const gstRate = 0.05;
    const base3hr = price3hr / (1 + gstRate);
    const base6hr = price6hr / (1 + gstRate);
    const base12hr = price12hr / (1 + gstRate);
    
    // Calculate profit analysis
    const profit3hr = base3hr * 8;  // 3hr × 8 bookings
    const profit6hr = base6hr * 4;  // 6hr × 4 bookings
    const profit12hr = base12hr * 2; // 12hr × 2 bookings
    const totalProfit = profit3hr + profit6hr + profit12hr;
    
    // Update results
    document.getElementById('result3hr').textContent = `₹${base3hr.toFixed(2)}`;
    document.getElementById('result6hr').textContent = `₹${base6hr.toFixed(2)}`;
    document.getElementById('result12hr').textContent = `₹${base12hr.toFixed(2)}`;
    
    document.getElementById('profit3hr').textContent = `₹${profit3hr.toFixed(2)}`;
    document.getElementById('profit6hr').textContent = `₹${profit6hr.toFixed(2)}`;
    document.getElementById('profit12hr').textContent = `₹${profit12hr.toFixed(2)}`;
    document.getElementById('totalProfit').textContent = `₹${totalProfit.toFixed(2)}`;
}

function openFullDayCalculator() {
    window.open('full day calculation/index.html', '_blank');
}

// Load saved data on page load
window.addEventListener('load', function() {
    const saved3hr = localStorage.getItem('hourlyCalc_price3hr');
    const saved6hr = localStorage.getItem('hourlyCalc_price6hr');
    const saved12hr = localStorage.getItem('hourlyCalc_price12hr');
    
    if (saved3hr) document.getElementById('price3hr').value = saved3hr;
    if (saved6hr) document.getElementById('price6hr').value = saved6hr;
    if (saved12hr) document.getElementById('price12hr').value = saved12hr;
});

