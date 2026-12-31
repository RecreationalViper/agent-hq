// Some free AIs answer "200 OK" with a billing or account notice instead of real work
// (Pollinations did this in Dec 2026, and its notice was saved as 106 agent reports).
// Only short texts, or texts that open with the notice, count, so a real report that mentions credits is safe.
const NOTICE = /only spends Quest balance|enter\.pollinations\.ai|allow paid balance|isn[\u2019']t your Pollinations account/i;
export const isProviderNotice = (text = "") => NOTICE.test(text.length < 1500 ? text : text.slice(0, 600));
