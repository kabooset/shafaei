function calculateAge(birthDate) {
    const now = new Date();
    const birth = new Date(birthDate + 'T00:00:00');
    
    let diffMs = now.getTime() - birth.getTime();
    
    let years = now.getFullYear() - birth.getFullYear();
    const monthDiff = now.getMonth() - birth.getMonth();
    const dayDiff = now.getDate() - birth.getDate();
    
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        years--;
    }
    
    let months = monthDiff;
    if (dayDiff < 0) {
        months--;
    }
    if (months < 0) {
        months += 12;
    }
    
    let days = dayDiff;
    if (days < 0) {
        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += lastMonth.getDate();
    }
    
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    return {
        years,
        months,
        days,
        hours,
        minutes,
        seconds,
        totalMs: diffMs
    };
}

function formatAge(age) {
    const parts = [];
    
    if (age.years > 0) {
        parts.push(`${age.years.toLocaleString('fa-IR')} سال`);
    }
    
    if (age.months > 0) {
        parts.push(`${age.months.toLocaleString('fa-IR')} ماه`);
    }
    
    if (age.days > 0) {
        parts.push(`${age.days.toLocaleString('fa-IR')} روز`);
    }
    
    if (parts.length < 2) {
        if (age.hours > 0) {
            parts.push(`${age.hours.toLocaleString('fa-IR')} ساعت`);
        }
        if (parts.length < 2 && age.minutes > 0) {
            parts.push(`${age.minutes.toLocaleString('fa-IR')} دقیقه`);
        }
        if (parts.length < 2 && age.seconds >= 0) {
            parts.push(`${age.seconds.toLocaleString('fa-IR')} ثانیه`);
        }
    }
    
    return parts.slice(0, 3).join('، ');
}

function updateAges() {
    const fatherBirthDate = '1973-06-25';
    const fatherAge = calculateAge(fatherBirthDate);
    
    const fatherAgeShamsiElement = document.getElementById('father-age-shamsi');
    const fatherAgeMiladiElement = document.getElementById('father-age-miladi');
    
    if (fatherAgeShamsiElement) {
        fatherAgeShamsiElement.textContent = `(سن: ${formatAge(fatherAge)})`;
    }
    if (fatherAgeMiladiElement) {
        fatherAgeMiladiElement.textContent = `(سن: ${formatAge(fatherAge)})`;
    }
}

function toggleCompanyDetails() {
    const content = document.getElementById('companyDetails');
    const button = document.querySelector('.expand-btn');
    
    if (content && button) {
        content.classList.toggle('expanded');
        button.classList.toggle('expanded');
    }
}

function downloadInfo() {
    const link = document.createElement('a');
    link.href = 'info.md';
    link.download = 'info.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

document.addEventListener('DOMContentLoaded', function() {
    updateAges();
    
    setInterval(updateAges, 1000);
});

