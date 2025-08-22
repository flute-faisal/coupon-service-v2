const Razorpay = require('razorpay');

const RazorPayInstance = new Razorpay({
    key_id: "rzp_test_xbgHehVsahTAuR",//process.env.RAZOR_PAY_KEY_ID,//"rzp_live_W1n5u6oWoTnwYj",
    key_secret: "mAcql0sf7hMZmQEomfN5BoSX"//process.env.RAZOR_PAY_KEY_SECRET//"Kv22PzUQMKEyeddt9tBbrBGu",
});

export default RazorPayInstance 