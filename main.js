let days = document.querySelector('.days');

function countdown() {
    let now = new Date();
    let halloween = new Date(now.getFullYear(), 9, 31); // October 31

    if (now > halloween) {
        halloween.setFullYear(halloween.getFullYear() + 1);
    }

    let diff = halloween - now;

    let d = diff / (1000 * 60 * 60 * 24); // days with decimals

    // Format: always 6 digits before decimal, 5 after
    let formatted = d.toFixed(15); // 5 decimal places

    days.innerText = formatted;
}

// Update every 50ms
setInterval(countdown, 50);
countdown();
