// src/services/api.ts

export const mockOrders = [
  {
    id: "ORD-58294",
    date: "24 Jul 2024",
    total: "$1,250.00",
    status: "Delivered",
    items: [
      {
        name: "Premium Egyptian Cotton",
        qty: "50 meters",
        price: "$750.00",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBck-mqKYUzaPA2I9ehew7MDW55NvnaSmxu4vbiUg4EUaakac1L_6PNZewegwiNjZc3kPN1OnUro-kGxlqeUSYTWJphum9Hfc2ss56ugZPc6gIrUfXc1YvPixpPSjPq1jCE-WLIv6ofPrQY-hb2DILosrfP7Q-SExDbxaVqmHB9l9nQJxfiuFkqfHW5JGGhTtkCXsilavaLVtoHnWuU0zi3srS1Z-x9-1WODbY1cDes6bbnYAxOt_GeySVXIuibNaMnqy09D96TpuA",
      },
      {
        name: "Charmeuse Silk",
        qty: "20 meters",
        price: "$500.00",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGo3kHCthk7Q5UGLwbMsiOiKC1WiHdXqLpY_f4T4a2Oz_gBGQ9RxxccOWhMrC2ODevKg7AEKouGs0GIYB5kiQ04PwZtdyAW_CldbPEQSOS3TNL7LazkRV1fUi16wHD0WGQqONDSlQ-A2io3T56wa8sonswzD6ih7RpAPVK5XQFkFmu8PKKuOUfA96VgpCZxgXvWw-13NILGdDaGs6N0OKNrIiCqMHm_dAORGApPnud7v8vOqs39uKen-9cq4HycLGV90iUONNKvNU",
      }
    ]
  },
  {
    id: "ORD-58215",
    date: "15 Jul 2024",
    total: "$890.50",
    status: "Pending",
    items: [
      {
        name: "Belgian Linen",
        qty: "100 meters",
        price: "$890.50",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKe5bOyXMK5G9vYlGy6aVuQLNg_5DeqUz8eoCHfNIH28vcSVa9LSQi3mkKT_aO6yM3hPjZJWdf37UO3GLDNo2KvBQJVc4Xm7DP6jNfSzDBzuYMiGlXT7znc9mHYIlNsXMzfZJ_t9tTkKVmim4SVw1qdxX8dd-Vcm6HkpzoxfVOSB7jjrhhLOVD3Mss_vfGrtZq4W_S0nh98-6kWC1xP9ccSqNI8LaVVVrxM671me0qCMd9tVg8I0WrIYbOP3cxjss24kjvifSIxjY",
      }
    ]
  },
  {
    id: "ORD-58102",
    date: "02 Jul 2024",
    total: "$2,110.00",
    status: "Cancelled",
    items: [
       {
        name: "Merino Wool",
        qty: "80 meters",
        price: "$2,110.00",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0utLoOLzII_j2jfp0mec85Ilmz3Y0toOSB6R8qLgE9hg2Wjc1uWiEqpmAkZWt3eOBk0TCn1-ympPg2b6G9Kg73AoYaWTnjg93BDL-9imb-sBrXv2uolQowBaBw7GRC2WJbFgd7nnXpmrflv4nJ-F5XWZiky0CWYhMZq40iMVb7E5w0Hcsrp2IRwQgHkCxCAVIKMdsbHeFBCM2TD1Z3EO1IdJm3vFeIlP60QPghfFwOKYddGNcb0o3H1fql-7qXzex-y1CXKUqcA8",
      }
    ]
  },
  {
    id: "ORD-58055",
    date: "21 Jun 2024",
    total: "$545.75",
    status: "Delivered",
    items: [
      {
        name: "Heavyweight Denim",
        qty: "35 meters",
        price: "$545.75",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkCnzd7hVUp7NpcJL1PX86hhBPmKKQyt8CvBDkzc1x5cZwUgXPA8MbQGnR0qEotEpXWnLtIpE7YDZjbIlyBiuEv2xYMTUOmmXo8T_ShfausmcAu6io56Ih6JYXgLI6s9R9LW1b2n_9ZLXA1OUJ2OKOjbpXqRClEgbvYWnOIftPyGG-bQ_BwQPDVtP27G6qYTg3SnBvrO9kjWzPreqXZVMlfn6PAuzjIG3xQCyPgWArCxtgLPi1IsCEjlmnPPOuliMtoFFqSURLyCM",
      }
    ]
  }
];

export const mockCart = [
  {
    id: "1",
    name: "Premium Egyptian Cotton",
    price: 15.00,
    qty: 50,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBck-mqKYUzaPA2I9ehew7MDW55NvnaSmxu4vbiUg4EUaakac1L_6PNZewegwiNjZc3kPN1OnUro-kGxlqeUSYTWJphum9Hfc2ss56ugZPc6gIrUfXc1YvPixpPSjPq1jCE-WLIv6ofPrQY-hb2DILosrfP7Q-SExDbxaVqmHB9l9nQJxfiuFkqfHW5JGGhTtkCXsilavaLVtoHnWuU0zi3srS1Z-x9-1WODbY1cDes6bbnYAxOt_GeySVXIuibNaMnqy09D96TpuA",
  },
  {
    id: "2",
    name: "Charmeuse Silk",
    price: 25.00,
    qty: 20,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGo3kHCthk7Q5UGLwbMsiOiKC1WiHdXqLpY_f4T4a2Oz_gBGQ9RxxccOWhMrC2ODevKg7AEKouGs0GIYB5kiQ04PwZtdyAW_CldbPEQSOS3TNL7LazkRV1fUi16wHD0WGQqONDSlQ-A2io3T56wa8sonswzD6ih7RpAPVK5XQFkFmu8PKKuOUfA96VgpCZxgXvWw-13NILGdDaGs6N0OKNrIiCqMHm_dAORGApPnud7v8vOqs39uKen-9cq4HycLGV90iUONNKvNU",
  }
];

export const loginUser = async (phone: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "OTP sent" });
    }, 1000);
  });
};

export const verifyOtp = async (code: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        token: "mock-jwt-token",
        user: {
          name: "John Doe",
          phone: "+1234567890",
          email: "john@example.com",
          avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBck-mqKYUzaPA2I9ehew7MDW55NvnaSmxu4vbiUg4EUaakac1L_6PNZewegwiNjZc3kPN1OnUro-kGxlqeUSYTWJphum9Hfc2ss56ugZPc6gIrUfXc1YvPixpPSjPq1jCE-WLIv6ofPrQY-hb2DILosrfP7Q-SExDbxaVqmHB9l9nQJxfiuFkqfHW5JGGhTtkCXsilavaLVtoHnWuU0zi3srS1Z-x9-1WODbY1cDes6bbnYAxOt_GeySVXIuibNaMnqy09D96TpuA"
        }
      });
    }, 1000);
  });
};

export const fetchOrders = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockOrders);
    }, 1000);
  });
};

export const fetchCart = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockCart);
      }, 500);
    });
};
