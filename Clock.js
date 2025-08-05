function startClock() {
    function updateClock() {
        const now = new Date();
        let hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        const amPm = hours >= 12 ? 'PM' : 'AM';

        hours = hours % 12 || 12; // Convert to 12-hour format

        updateTimeSection('hours', hours);
        updateTimeSection('minutes', minutes);
        updateTimeSection('seconds', seconds);
        document.getElementById('am-pm').textContent = amPm;
    }

    function updateTimeSection(sectionId, value) {
        const section = document.getElementById(sectionId);
        const digits = value.toString().padStart(2, '0').split('');

        section.querySelectorAll('.time_segment').forEach((segment, index) => {
            updateSegment(segment, digits[index]);
        });
    }

    function updateSegment(segment, newValue) {
        const top = segment.querySelector('.segment_display_top');
        const bottom = segment.querySelector('.segment_display_bottom');
        const overlayTop = segment.querySelector('.segment_overlay_top');
        const overlayBottom = segment.querySelector('.segment_overlay_bottom');

        if (top.textContent !== newValue) {
            overlayTop.textContent = top.textContent;
            overlayBottom.textContent = newValue;

            segment.classList.add('flip');

            setTimeout(() => {
                top.textContent = newValue;
                bottom.textContent = newValue;
                segment.classList.remove('flip');
            }, 400);
        }
    }

    setInterval(updateClock, 1000);
    updateClock();
}

// document.addEventListener('DOMContentLoaded', startClock);
document.addEventListener("DOMContentLoaded", function () {
    function updateClock() {
        let now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        let seconds = now.getSeconds();
        let amPm = hours >= 12 ? "PM" : "AM";
        
        hours = hours % 12 || 12; // Convert to 12-hour format
        
        updateSegment("hours", hours);
        updateSegment("minutes", minutes);
        updateSegment("seconds", seconds);
        
        document.getElementById("am-pm").textContent = amPm;
    }

    function updateSegment(id, value) {
        let valueStr = value.toString().padStart(2, "0");
        let segments = document.getElementById(id).querySelectorAll(".time_segment");
        
        for (let i = 0; i < 2; i++) {
            let digit = valueStr[i];
            let segment = segments[i].querySelector(".segment_display");
            let overlay = segments[i].querySelector(".segment_overlay");
            let currentTop = segment.querySelector(".segment_display_top").textContent;
            
            if (currentTop !== digit) {
                overlay.classList.add("flip");
                
                setTimeout(() => {
                    segment.querySelector(".segment_display_top").textContent = digit;
                    segment.querySelector(".segment_display_bottom").textContent = digit;
                    overlay.querySelector(".segment_overlay_top").textContent = digit;
                    overlay.querySelector(".segment_overlay_bottom").textContent = digit;
                }, 400);
                
                setTimeout(() => {
                    overlay.classList.remove("flip");
                }, 800 );
            }
        }
    }
    setInterval(updateClock, 1000 );
    updateClock();
});