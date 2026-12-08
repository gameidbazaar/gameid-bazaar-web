// page-router.js
export const CLEAN_PAGES = {
  main: { title: "Main Page", file: "index.html", route: "./" },
  splash: { title: "Splash Page", file: "splash.html", route: "./SplashPage" },
  login: { title: "Login Page", file: "login.html", route: "./LoginPage" },
  register: { title: "Register Page", file: "signup.html", route: "./RegisterPage" },
  home: { title: "Home Page", file: "kajmaf838.html", route: "./HomePage" },
  wallet: { title: "Wallet Page", file: "wallet.html", route: "./WalletPage" },
  shop: { title: "Shop Page", file: "shop.html", route: "./ShopPage" },
  menu: { title: "Menu Page", file: "menu.html", route: "./MenuPage" }
};

export function setPageTitle(pageKey) {
  const info = CLEAN_PAGES[pageKey];
  if (info && info.title) {
    document.title = info.title;
  }
}

export function goCleanPage(pageKey, params = null, useCleanRoute = false) {
  const info = CLEAN_PAGES[pageKey] || CLEAN_PAGES.home;
  const targetPath = useCleanRoute ? info.route : info.file;
  const url = new URL(targetPath, window.location.href);
  if (params && typeof params === "object") {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && String(v) !== "") {
        url.searchParams.set(k, String(v));
      }
    });
  }
  window.location.href = url.href;
}
