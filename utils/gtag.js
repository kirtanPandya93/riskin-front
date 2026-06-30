export const sendGAEvent = ({ action, category, label, value }) => {
    if (typeof window !== 'undefined' && window.gtag) {
        const eventParams = {
            event_category: category,
            event_label: label,
        };
        if (value !== undefined) {
            eventParams.value = value;
        }
        window.gtag('event', action, eventParams);
        console.log(`GA Event Sent: Action=${action}, Category=${category}, Label=${label}${value !== undefined ? ', Value=' + value : ''}`);
    } else {
        console.warn('GA Event Not Sent: window.gtag not found.', { action, category, label, value });
    }
};
