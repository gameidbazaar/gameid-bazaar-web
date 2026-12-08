// page-router.js
export const CLEAN_PAGES = {
  login: { title: "Login Page", file: "login.html", clean: "LoginPage.html" },
  register: { title: "Register Page", file: "signup.html", clean: "RegisterPage.html" },
  home: { title: "Home Page", file: "kajmaf838.html", clean: "HomePage.html" },
  wallet: { title: "Wallet Page", file: "wallet.html", clean: "WalletPage.html" },
  shop: { title: "Shop Page", file: "shop.html", clean: "ShopPage.html" },
  menu: { title: "Menu Page", file: "menu.html", clean: "MenuPage.html" }
};

export function setPageTitle(pageKey) {
  const info = CLEAN_PAGES[pageKey];
  if (info && info.title) {
    document.title = info.title;
  }
}

export function goCleanPage(pageKey, params = null) {
  const info = CLEAN_PAGES[pageKey] || CLEAN_PAGES.home;
  const url = new URL(info.file, window.location.href);
  if (params && typeof params === "object") {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && String(v) !== "") {
        url.searchParams.set(k, String(v));
      }
    });
  }
  window.location.href = url.href;
}
