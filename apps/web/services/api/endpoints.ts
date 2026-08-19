export const ENDPOINTS = {
    AUTH: {
        LOGIN: "/auth/login",
        REGISTER: "/auth/register",
        LOGOUT: "/auth/logout",
        REFRESH: "/auth/refresh",
        FORGOT_PASSWORD: "/auth/forgot-password",
        RESET_PASSWORD: "/auth/reset-password",
        VERIFY_EMAIL: "/auth/verify-email",
        ME: "/auth/me",
        VERIFY: "/auth/verify",
    },

    CART: {
        GET: "/cart",
        ADD_ITEM: "/cart/items",
        UPDATE_ITEM: (id: string) => `/cart/items/${id}` as const,
        REMOVE_ITEM: (id: string) => `/cart/items/${id}` as const,
        CLEAR: "/cart",
        MERGE: "/cart/merge",
    },

    USERS: {
        INDEX: "/users",
        STATS: "/users/stats",
        SHOW: (id: string | number) => `/users/${id}` as const,
        UPDATE: (id: string | number) => `/users/${id}` as const,
        DESTROY: (id: string | number) => `/users/${id}` as const,
        AVATAR: (id: string | number) => `/users/${id}/avatar` as const,
        ADDRESSES: (id: string | number) => `/users/${id}/addresses` as const,
        ADDRESS_UPDATE: (userId: string | number, addressId: string | number) =>
            `/users/${userId}/addresses/${addressId}` as const,
    },

    PRODUCTS: {
        INDEX: "/products",
        STATS: "/products/stats",
        SHOW: (idOrSlug: string) => `/products/${idOrSlug}` as const,
        CREATE: "/products",
        UPDATE: (id: string) => `/products/${id}` as const,
        DESTROY: (id: string) => `/products/${id}` as const,
    },

    CATEGORIES: {
        INDEX: "/categories",
        SHOW: (idOrSlug: string) => `/categories/${idOrSlug}` as const,
        CREATE: "/categories",
        UPDATE: (id: string) => `/categories/${id}` as const,
        DESTROY: (id: string) => `/categories/${id}` as const,
    },

    ORDERS: {
        INDEX: "/orders",
        STATS: "/orders/stats",
        MY_ORDERS: "/orders/my-orders",
        SHOW: (idOrNumber: string) => `/orders/${idOrNumber}` as const,
        CREATE: "/orders",
        UPDATE: (id: string) => `/orders/${id}` as const,
        DESTROY: (id: string) => `/orders/${id}` as const,
    },

    PAYMENTS: {
        INDEX: "/payments",
        STATS: "/payments/stats",
        SHOW: (id: string) => `/payments/${id}` as const,
        UPDATE: (id: string) => `/payments/${id}` as const,
        REFUND: (id: string) => `/payments/${id}/refund` as const,
    },

    REVIEWS: {
        INDEX: "/reviews",
        STATS: "/reviews/stats",
        BY_PRODUCT: (idOrSlug: string) => `/reviews/product/${idOrSlug}` as const,
        SHOW: (id: string) => `/reviews/${id}` as const,
        CREATE: "/reviews",
        VOTE: (id: string) => `/reviews/${id}/vote` as const,
        UPDATE: (id: string) => `/reviews/${id}` as const,
        DESTROY: (id: string) => `/reviews/${id}` as const,
    },

    PROMOTIONS: {
        OFFERS: "/offers",
        OFFER_SHOW: (id: string) => `/offers/${id}` as const,
        OFFER_UPDATE: (id: string) => `/offers/${id}` as const,
        OFFER_DELETE: (id: string) => `/offers/${id}` as const,
        PROMO_CODES: "/promo-codes",
        PROMO_CODE_SHOW: (id: string) => `/promo-codes/${id}` as const,
        PROMO_CODE_VALIDATE: "/promo-codes/validate",
        PROMO_CODE_UPDATE: (id: string) => `/promo-codes/${id}` as const,
        PROMO_CODE_DELETE: (id: string) => `/promo-codes/${id}` as const,
        MARKETING_STATS: "/marketing/stats",
    },

    DASHBOARD: {
        OVERVIEW: "/dashboard/overview",
        STATS: "/dashboard/stats",
    },

    CONTENT: {
        BLOCKS: "/content/blocks",
    },

    UPLOAD: {
        IMAGE: "/upload/image",
        VIDEO: "/upload/video",
        DELETE: "/upload",
    },
} as const;
