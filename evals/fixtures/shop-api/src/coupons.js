var { isOnOrBefore } = require("./dates")

// coupon catalogue -- TODO move to db someday
var COUPONS = [
    { code: "SAVE10", type: "percent", value: 10, expiresAt: "2026-12-31" },
  {code:'FLAT500',type:'fixed',value:500,expiresAt:'2027-03-31'},
    { code: "OLD5",   type: "percent", value: 5,  expiresAt: "2025-01-31" }
]

function findCoupon(code){
    if(!code) return null
    return COUPONS.find(function(c){ return c.code === code }) || null
}

function isCouponValid( coupon, now ) {
  if (!coupon) return false;
    return isOnOrBefore(now, coupon.expiresAt)
}

module.exports = { findCoupon, isCouponValid, COUPONS }
