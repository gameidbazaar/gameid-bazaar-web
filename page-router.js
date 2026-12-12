// page-router.js
export const CLEAN_PAGES = {
  main: { title: "GameID Bazaar", file: "index.html", route: "./" },
  splash: { title: "GameID Bazaar", file: "splash/index.html", route: "./splash/" },
  login: { title: "Login - GameID Bazaar", file: "login/index.html", route: "./login/" },
  register: { title: "Register - GameID Bazaar", file: "register/index.html", route: "./register/" },
  home: { title: "Home - GameID Bazaar", file: "home/index.html", route: "./home/" },
  shop: { title: "Shop - GameID Bazaar", file: "shop/index.html", route: "./shop/" },
  wallet: { title: "Wallet - GameID Bazaar", file: "wallet/index.html", route: "./wallet/" },
  statement: { title: "Statement - GameID Bazaar", file: "statement/index.html", route: "./statement/" },
  menu: { title: "Menu - GameID Bazaar", file: "menu/index.html", route: "./menu/" },
  profile: { title: "Profile - GameID Bazaar", file: "profile/index.html", route: "./profile/" },
  customer: { title: "Customer - GameID Bazaar", file: "customer/index.html", route: "./customer/" },
  chat: { title: "Chat - GameID Bazaar", file: "chat/index.html", route: "./chat/" },
  chatlist: { title: "Chat List - GameID Bazaar", file: "chatlist/index.html", route: "./chatlist/" },
  mypost: { title: "My Posts - GameID Bazaar", file: "mypost/index.html", route: "./mypost/" },
  complaint: { title: "Complaint - GameID Bazaar", file: "complaint/index.html", route: "./complaint/" },
  download: { title: "Download - GameID Bazaar", file: "download/index.html", route: "./download/" }
};

export function setPageTitle(pageKey) {
  const info = CLEAN_PAGES[pageKey];
  if (info && info.title) {
    document.title = info.title;
  }
}

export function goCleanPage(pageKey, params = null, useCleanRoute = true) {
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
