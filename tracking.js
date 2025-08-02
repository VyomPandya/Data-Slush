// Initialize dataLayer
window.dataLayer = window.dataLayer || [];

// Navigation click tracking
function trackNavClick(sectionName) {
    dataLayer.push({
        'event': 'nav_click',
        'section_name': sectionName
    });
    console.log('Nav click tracked:', sectionName);
}

// Scroll depth tracking
let scrollMilestones = [25, 50, 75, 100];
let trackedMilestones = new Set();

function trackScrollDepth() {
    const scrollTop = window.scrollY;
    const documentHeight = document.body.scrollHeight - window.innerHeight;
    const scrollPercent = Math.round((scrollTop / documentHeight) * 100);
    
    scrollMilestones.forEach(milestone => {
        if (scrollPercent >= milestone && !trackedMilestones.has(milestone)) {
            dataLayer.push({
                'event': 'scroll_depth',
                'scroll_percent': milestone
            });
            trackedMilestones.add(milestone);
            console.log('Scroll milestone tracked:', milestone + '%');
        }
    });
}

// Add scroll event listener
window.addEventListener('scroll', trackScrollDepth); 