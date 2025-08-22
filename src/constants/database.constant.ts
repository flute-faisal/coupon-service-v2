export const DB_CONSTANT = Object.freeze({
  SOMETHING: "hello",
  FEATURES_TYPE: {
    SUBSCRIPTION: "subscription",
    DATING: "dating",
  },
  CURRENCY: {
    USD: 'USD',
    INR: 'INR'
  },
  PLAN_STATUS: {
    ACTIVE: 'active',
    INACTIVE: 'inactive'
  },
  DEVICE_TYPE: {
    ANDROID: 1,
    IOS: 2
  },
  PAYMENT_STATUS: {
    SUCCESSFUL: 'SUCCESS',
    PENDING: 'PENDING',
    FAILED: 'FAILED',
    AUTHORIZED: 'AUTHORIZED',
  },
  PAYMENT_TYPE: {
    RECHARGE: "recharge",
    SUBSCRIPTION: "subscription",
  },
  VALIDITY_TYPE: {
    MONTHLY: 'monthly',
    THREE_MONTH: 'three_month',
    YEARLY: 'yearly',
    ONEDAY: 'oneday',
    WEEKLY: "weekly",
    HALF_YEARLY: "half_yearly",
    UNLIMITED: "unlimited"
  },
  GROUP_TYPE: {
    SPORTlIGHT: 1,
    GOODVIEBS: 2,
    COMPLIMENT: 3,
    LIKES: 4,
    OTHER: 5
  },
  IN_APP_PRODCUT_TYPE: {
    SUBSCRIPTION: 1,
    DATING: 2
  }
});
