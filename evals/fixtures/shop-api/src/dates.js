// Date helpers shared across the service.

/** Format a Date as a calendar day string, e.g. for coupon expiry checks. */
function formatDate(d) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/** True if `now` is on or before the given YYYY-MM-DD day. */
function isOnOrBefore(now, day) {
  return formatDate(now) <= day;
}

module.exports = { formatDate, isOnOrBefore };
