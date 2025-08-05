const targetDate = '2025-10-25T22:15:00';

// Variables to store previous digits for seconds, minutes, hours, and days
let previousSecondsTens = -1;
let previousSecondsOnes = -1;
let previousMinutesTens = -1;
let previousMinutesOnes = -1;
let previousHoursTens = -1;
let previousHoursOnes = -1;
let previousDaysTens = -1;
let previousDaysOnes = -1;

function getTimeSegmentElement(segmentElement) {
    const segmentDisplay = segmentElement.querySelector('.segment_display');
    const segmentDisplayTop = segmentDisplay.querySelector('.segment_display_top');
    const segmentDisplayBottom = segmentDisplay.querySelector('.segment_display_bottom');
    const segmentOverlay = segmentDisplay.querySelector('.segment_overlay');
    const segmentOverlayTop = segmentOverlay.querySelector('.segment_overlay_top');
    const segmentOverlayBottom = segmentOverlay.querySelector('.segment_overlay_bottom');

    return {
        segmentDisplayTop,
        segmentDisplayBottom,
        segmentOverlay,
        segmentOverlayTop,
        segmentOverlayBottom
    };
}

function updateSegmentValues(displayElement, overlayElement, value) {
    displayElement.textContent = value;
    overlayElement.textContent = value;
}

function updateTimeSegment(segmentElement, timeValue) {
    const segmentElements = getTimeSegmentElement(segmentElement);
    segmentElements.segmentOverlay.classList.add('flip');

    // Update the top segment
    updateSegmentValues(
        segmentElements.segmentDisplayTop,
        segmentElements.segmentOverlayBottom,
        timeValue
    );

    function finishAnimation() {
        segmentElements.segmentOverlay.classList.remove('flip');
        updateSegmentValues(
            segmentElements.segmentDisplayBottom,
            segmentElements.segmentOverlayTop,
            timeValue
        );

        this.removeEventListener('animationend', finishAnimation);
    }

    segmentElements.segmentOverlay.addEventListener('animationend', finishAnimation);
}

function updateTimeSection(sectionID, timeValue, previousTens, previousOnes) {
    const firstNumber = Math.floor(timeValue / 10); // Tens digit
    const secondNumber = timeValue % 10; // Ones digit

    const sectionElement = document.getElementById(sectionID);
    const timeSegments = sectionElement.querySelectorAll('.time_segment');

    // Update only if tens or ones place has changed
    if (firstNumber !== previousTens) {
        updateTimeSegment(timeSegments[0], firstNumber);  // Update tens digit
    }
    
    if (secondNumber !== previousOnes) {
        updateTimeSegment(timeSegments[1], secondNumber);  // Update ones digit
    }

    return { firstNumber, secondNumber };
}

function getTimeRemaining(targetDateTime) {
    const nowTime = Date.now();
    const secondsRemaining = Math.floor((targetDateTime - nowTime) / 1000);

    const complete = nowTime >= targetDateTime;

    if (complete) {
        return {
            complete,
            days: 0,
            seconds: 0,
            minutes: 0,
            hours: 0
        };
    }

    let days = Math.floor(secondsRemaining / 86400); // 1 day = 86400 seconds
    let hours = Math.floor((secondsRemaining % 86400) / 3600);
    let minutes = Math.floor((secondsRemaining % 3600) / 60);
    let seconds = secondsRemaining % 60;

    return {
        days,
        seconds,
        minutes,
        hours
    };
}

function updateAllSegments() {
    const targetTimeStamp = new Date(targetDate).getTime();
    const timeRemainingBits = getTimeRemaining(targetTimeStamp);

    // Update days, seconds, minutes, and hours sections
    const updatedDays = updateTimeSection('days', timeRemainingBits.days, previousDaysTens, previousDaysOnes);
    const updatedSeconds = updateTimeSection('seconds', timeRemainingBits.seconds, previousSecondsTens, previousSecondsOnes);
    const updatedMinutes = updateTimeSection('minutes', timeRemainingBits.minutes, previousMinutesTens, previousMinutesOnes);
    const updatedHours = updateTimeSection('hours', timeRemainingBits.hours, previousHoursTens, previousHoursOnes);

    // Update previous values for the next interval
    previousDaysTens = updatedDays.firstNumber;
    previousDaysOnes = updatedDays.secondNumber;
    previousSecondsTens = updatedSeconds.firstNumber;
    previousSecondsOnes = updatedSeconds.secondNumber;
    previousMinutesTens = updatedMinutes.firstNumber;
    previousMinutesOnes = updatedMinutes.secondNumber;
    previousHoursTens = updatedHours.firstNumber;
    previousHoursOnes = updatedHours.secondNumber;

    return timeRemainingBits.complete;
}

const countdownTimer = setInterval(() => {
    const isComplete = updateAllSegments();

    if (isComplete) {
        clearInterval(countdownTimer);
    }
}, 1000);
