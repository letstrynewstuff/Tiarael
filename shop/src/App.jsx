// // import { useEffect, useState } from "react";
// // import Navbar from "./components/Navbar.jsx";
// // import ChatButton from "./components/ChatButton.jsx";
// // import Loader, { loaderMinMs } from "./components/Loader.jsx";
// // import GlobalLoader from "./components/GlobalLoader.jsx";
// // import useRoute from "./hooks/useRoute.js";
// // import useScrollReveal from "./hooks/useScrollReveal.js";
// // import { useAuth } from "./data/authStore.js";

// // import Home from "./pages/Home.jsx";
// // import Shop from "./pages/Shop.jsx";
// // import Blog from "./pages/Blog.jsx";
// // import Bespoke from "./pages/Bespoke.jsx";
// // import About from "./pages/About.jsx";
// // import Contact from "./pages/Contact.jsx";
// // import Cart from "./pages/Cart.jsx";
// // import Checkout from "./pages/Checkout.jsx";
// // import Admin from "./pages/Admin.jsx";
// // import SignIn from "./pages/SignIn.jsx";
// // import Register from "./pages/Register.jsx";

// // function ComingSoon() {
// //   return (
// //     <section className="page page--center">
// //       <p className="page-header__eyebrow">Coming soon</p>
// //       <h1 className="page-header__title">This page is on its way</h1>
// //       <a href="#/" className="btn btn--pink">
// //         Back home
// //       </a>
// //     </section>
// //   );
// // }

// // export default function App() {
// //   const route = useRoute();
// //   const { user, ready } = useAuth();
// //   const [minDone, setMinDone] = useState(false);
// //   const [loaderGone, setLoaderGone] = useState(false);

// //   useScrollReveal();

// //   // Keep the splash up long enough to finish writing the brand name.
// //   useEffect(() => {
// //     const t = setTimeout(() => setMinDone(true), loaderMinMs());
// //     return () => clearTimeout(t);
// //   }, []);

// //   // Hero animations wait for this class, so they play after the splash leaves.
// //   useEffect(() => {
// //     document.documentElement.classList.toggle("is-ready", loaderGone);
// //   }, [loaderGone]);

// //   const isAdminRoute = route === "/admin";
// //   const isAdminUser = user?.role === "admin";

// //   useEffect(() => {
// //     if (ready && isAdminRoute && !isAdminUser) {
// //       window.location.hash = "#/signin";
// //     }
// //   }, [ready, isAdminRoute, isAdminUser]);

// //   let page;

// //   if (route.startsWith("/blog/")) {
// //     page = <Blog slug={decodeURIComponent(route.slice("/blog/".length))} />;
// //   } else {
// //     switch (route) {
// //       case "/":
// //         page = <Home />;
// //         break;
// //       case "/shop":
// //         page = <Shop />;
// //         break;
// //       case "/blog":
// //         page = <Blog />;
// //         break;
// //       case "/bespoke":
// //         page = <Bespoke />;
// //         break;
// //       case "/about":
// //         page = <About />;
// //         break;
// //       case "/contact":
// //         page = <Contact />;
// //         break;
// //       case "/cart":
// //         page = <Cart />;
// //         break;
// //       case "/checkout":
// //         page = <Checkout />;
// //         break;
// //       case "/signin":
// //         page = <SignIn />;
// //         break;
// //       case "/register":
// //         page = <Register />;
// //         break;
// //       default:
// //         page = <ComingSoon />;
// //     }
// //   }

// //   return (
// //     <>
// //       {!loaderGone && (
// //         <Loader done={ready && minDone} onExited={() => setLoaderGone(true)} />
// //       )}

// //       {ready &&
// //         (isAdminRoute ? (
// //           isAdminUser ? (
// //             <Admin />
// //           ) : null
// //         ) : (
// //           <>
// //             <Navbar route={route} />
// //             <main key={route} className="page-in">
// //               {page}
// //             </main>
// //             <ChatButton />
// //           </>
// //         ))}

// //       <GlobalLoader />
// //     </>
// //   );
// // }

// import { useEffect, useState } from "react";
// import Navbar from "./components/Navbar.jsx";
// import ChatButton from "./components/ChatButton.jsx";
// import Loader, { loaderMinMs } from "./components/Loader.jsx";
// import GlobalLoader from "./components/GlobalLoader.jsx";
// import useRoute from "./hooks/useRoute.js";
// import useScrollReveal from "./hooks/useScrollReveal.js";
// import { useAuth } from "./data/authStore.js";

// import Home from "./pages/Home.jsx";
// import Shop from "./pages/Shop.jsx";
// import Blog from "./pages/Blog.jsx";
// import Bespoke from "./pages/Bespoke.jsx";
// import About from "./pages/About.jsx";
// import Contact from "./pages/Contact.jsx";
// import Cart from "./pages/Cart.jsx";
// import Checkout from "./pages/Checkout.jsx";
// import CheckoutSuccess from "./pages/CheckoutSuccess.jsx";
// import CheckoutCancel from "./pages/CheckoutCancel.jsx";
// import Admin from "./pages/Admin.jsx";
// import SignIn from "./pages/SignIn.jsx";
// import Register from "./pages/Register.jsx";

// function ComingSoon() {
//   return (
//     <section className="page page--center">
//       <p className="page-header__eyebrow">Coming soon</p>
//       <h1 className="page-header__title">This page is on its way</h1>
//       <a href="#/" className="btn btn--pink">
//         Back home
//       </a>
//     </section>
//   );
// }

// export default function App() {
//   const route = useRoute();
//   const { user, ready } = useAuth();
//   const [minDone, setMinDone] = useState(false);
//   const [loaderGone, setLoaderGone] = useState(false);

//   useScrollReveal();

//   // Keep the splash up long enough to finish writing the brand name.
//   useEffect(() => {
//     const t = setTimeout(() => setMinDone(true), loaderMinMs());
//     return () => clearTimeout(t);
//   }, []);

//   // Hero animations wait for this class, so they play after the splash leaves.
//   useEffect(() => {
//     document.documentElement.classList.toggle("is-ready", loaderGone);
//   }, [loaderGone]);

//   const isAdminRoute = route === "/admin";
//   const isAdminUser = user?.role === "admin";

//   useEffect(() => {
//     if (ready && isAdminRoute && !isAdminUser) {
//       window.location.hash = "#/signin";
//     }
//   }, [ready, isAdminRoute, isAdminUser]);

//   // Checkout needs an account. Remember where they were going so Sign in can bring them back.
//   const needsLogin = route === "/checkout";
//   useEffect(() => {
//     if (ready && needsLogin && !user) {
//       try {
//         sessionStorage.setItem("tiarael.next", route);
//       } catch {
//         /* ignore */
//       }
//       window.location.replace("#/signin");
//     }
//   }, [ready, needsLogin, user, route]);

//   let page;

//   if (route.startsWith("/blog/")) {
//     page = <Blog slug={decodeURIComponent(route.slice("/blog/".length))} />;
//   } else {
//     switch (route) {
//       case "/":
//         page = <Home />;
//         break;
//       case "/shop":
//         page = <Shop />;
//         break;
//       case "/blog":
//         page = <Blog />;
//         break;
//       case "/bespoke":
//         page = <Bespoke />;
//         break;
//       case "/about":
//         page = <About />;
//         break;
//       case "/contact":
//         page = <Contact />;
//         break;
//       case "/cart":
//         page = <Cart />;
//         break;
//       case "/checkout":
//         // Show nothing while signed out; the effect above sends them to Sign in.
//         page = user ? <Checkout /> : null;
//         break;
//       case "/checkout/success":
//         page = <CheckoutSuccess />;
//         break;
//       case "/checkout/cancel":
//         page = <CheckoutCancel />;
//         break;
//       case "/signin":
//         page = <SignIn />;
//         break;
//       case "/register":
//         page = <Register />;
//         break;
//       default:
//         page = <ComingSoon />;
//     }
//   }

//   return (
//     <>
//       {!loaderGone && (
//         <Loader done={ready && minDone} onExited={() => setLoaderGone(true)} />
//       )}

//       {ready &&
//         (isAdminRoute ? (
//           isAdminUser ? (
//             <Admin />
//           ) : null
//         ) : (
//           <>
//             <Navbar route={route} />
//             <main key={route} className="page-in">
//               {page}
//             </main>
//             <ChatButton />
//           </>
//         ))}

//       <GlobalLoader />
//     </>
//   );
// }

// import { useEffect, useState } from "react";
// import Navbar from "./components/Navbar.jsx";
// import ChatButton from "./components/ChatButton.jsx";
// import Loader, { loaderMinMs } from "./components/Loader.jsx";
// import GlobalLoader from "./components/GlobalLoader.jsx";
// import useRoute from "./hooks/useRoute.js";
// import useScrollReveal from "./hooks/useScrollReveal.js";
// import { useAuth } from "./data/authStore.js";

// import Home from "./pages/Home.jsx";
// import Shop from "./pages/Shop.jsx";
// import Blog from "./pages/Blog.jsx";
// import Bespoke from "./pages/Bespoke.jsx";
// import About from "./pages/About.jsx";
// import Contact from "./pages/Contact.jsx";
// import Cart from "./pages/Cart.jsx";
// import Checkout from "./pages/Checkout.jsx";
// import CheckoutSuccess from "./pages/CheckoutSuccess.jsx";
// import CheckoutCancel from "./pages/CheckoutCancel.jsx";
// import Admin from "./pages/Admin.jsx";
// import SignIn from "./pages/SignIn.jsx";
// import Register from "./pages/Register.jsx";

// function ComingSoon() {
//   return (
//     <section className="page page--center">
//       <p className="page-header__eyebrow">Coming soon</p>
//       <h1 className="page-header__title">This page is on its way</h1>
//       <a href="#/" className="btn btn--pink">
//         Back home
//       </a>
//     </section>
//   );
// }

// export default function App() {
//   const rawRoute = useRoute();
//   // Ignore ?query parts (Stripe adds ?session_id=...) and trailing slashes.
//   const route = (rawRoute ?? "/").split("?")[0].replace(/\/+$/, "") || "/";

//   const { user, ready } = useAuth();
//   const [minDone, setMinDone] = useState(false);
//   const [loaderGone, setLoaderGone] = useState(false);

//   useScrollReveal();

//   // Keep the splash up long enough to finish writing the brand name.
//   useEffect(() => {
//     const t = setTimeout(() => setMinDone(true), loaderMinMs());
//     return () => clearTimeout(t);
//   }, []);

//   // Hero animations wait for this class, so they play after the splash leaves.
//   useEffect(() => {
//     document.documentElement.classList.toggle("is-ready", loaderGone);
//   }, [loaderGone]);

//   const isAdminRoute = route === "/admin";
//   const isAdminUser = user?.role === "admin";

//   useEffect(() => {
//     if (ready && isAdminRoute && !isAdminUser) {
//       window.location.hash = "#/signin";
//     }
//   }, [ready, isAdminRoute, isAdminUser]);

//   // Checkout needs an account. Remember where they were going so Sign in can bring them back.
//   const needsLogin = route === "/checkout";
//   useEffect(() => {
//     if (ready && needsLogin && !user) {
//       try {
//         sessionStorage.setItem("tiarael.next", route);
//       } catch {
//         /* ignore */
//       }
//       window.location.replace("#/signin");
//     }
//   }, [ready, needsLogin, user, route]);

//   let page;

//   if (route.startsWith("/blog/")) {
//     page = <Blog slug={decodeURIComponent(route.slice("/blog/".length))} />;
//   } else {
//     switch (route) {
//       case "/":
//         page = <Home />;
//         break;
//       case "/shop":
//         page = <Shop />;
//         break;
//       case "/blog":
//         page = <Blog />;
//         break;
//       case "/bespoke":
//         page = <Bespoke />;
//         break;
//       case "/about":
//         page = <About />;
//         break;
//       case "/contact":
//         page = <Contact />;
//         break;
//       case "/cart":
//         page = <Cart />;
//         break;
//       case "/checkout":
//         // Show nothing while signed out; the effect above sends them to Sign in.
//         page = user ? <Checkout /> : null;
//         break;
//       case "/checkout/success":
//         page = <CheckoutSuccess />;
//         break;
//       case "/checkout/cancel":
//         page = <CheckoutCancel />;
//         break;
//       case "/signin":
//         page = <SignIn />;
//         break;
//       case "/register":
//         page = <Register />;
//         break;
//       default:
//         page = <ComingSoon />;
//     }
//   }

//   return (
//     <>
//       {!loaderGone && (
//         <Loader done={ready && minDone} onExited={() => setLoaderGone(true)} />
//       )}

//       {ready &&
//         (isAdminRoute ? (
//           isAdminUser ? (
//             <Admin />
//           ) : null
//         ) : (
//           <>
//             <Navbar route={route} />
//             <main key={route} className="page-in">
//               {page}
//             </main>
//             <ChatButton />
//           </>
//         ))}

//       <GlobalLoader />
//     </>
//   );
// }

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import ChatButton from "./components/ChatButton.jsx";
import Loader, { loaderMinMs } from "./components/Loader.jsx";
import GlobalLoader from "./components/GlobalLoader.jsx";
import useRoute from "./hooks/useRoute.js";
import useScrollReveal from "./hooks/useScrollReveal.js";
import { useAuth } from "./data/authStore.js";

import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Blog from "./pages/Blog.jsx";
import Bespoke from "./pages/Bespoke.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import CheckoutSuccess from "./pages/CheckoutSuccess.jsx";
import CheckoutCancel from "./pages/CheckoutCancel.jsx";
import Admin from "./pages/Admin.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import SignIn from "./pages/SignIn.jsx";
import Register from "./pages/Register.jsx";

function ComingSoon() {
  return (
    <section className="page page--center">
      <p className="page-header__eyebrow">Coming soon</p>
      <h1 className="page-header__title">This page is on its way</h1>
      <a href="#/" className="btn btn--pink">
        Back home
      </a>
    </section>
  );
}

export default function App() {
  const rawRoute = useRoute();
  // Ignore ?query parts (Stripe adds ?session_id=...) and trailing slashes.
  const route = (rawRoute ?? "/").split("?")[0].replace(/\/+$/, "") || "/";

  const { user, ready } = useAuth();
  const [minDone, setMinDone] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);

  useScrollReveal();

  // Keep the splash up long enough to finish writing the brand name.
  useEffect(() => {
    const t = setTimeout(() => setMinDone(true), loaderMinMs());
    return () => clearTimeout(t);
  }, []);

  // Hero animations wait for this class, so they play after the splash leaves.
  useEffect(() => {
    document.documentElement.classList.toggle("is-ready", loaderGone);
  }, [loaderGone]);

  const isAdminRoute = route === "/admin";
  const isAdminLogin = route === "/admin/login";
  const isAdminUser = user?.role === "admin";

  // Dashboard needs an admin account; everyone else goes to the admin login.
  useEffect(() => {
    if (ready && isAdminRoute && !isAdminUser) {
      window.location.hash = "#/admin/login";
    }
  }, [ready, isAdminRoute, isAdminUser]);

  // Checkout needs an account. Remember where they were going so Sign in can bring them back.
  const needsLogin = route === "/checkout";
  useEffect(() => {
    if (ready && needsLogin && !user) {
      try {
        sessionStorage.setItem("tiarael.next", route);
      } catch {
        /* ignore */
      }
      window.location.replace("#/signin");
    }
  }, [ready, needsLogin, user, route]);

  let page;

  if (route.startsWith("/blog/")) {
    page = <Blog slug={decodeURIComponent(route.slice("/blog/".length))} />;
  } else {
    switch (route) {
      case "/":
        page = <Home />;
        break;
      case "/shop":
        page = <Shop />;
        break;
      case "/blog":
        page = <Blog />;
        break;
      case "/bespoke":
        page = <Bespoke />;
        break;
      case "/about":
        page = <About />;
        break;
      case "/contact":
        page = <Contact />;
        break;
      case "/cart":
        page = <Cart />;
        break;
      case "/checkout":
        // Show nothing while signed out; the effect above sends them to Sign in.
        page = user ? <Checkout /> : null;
        break;
      case "/checkout/success":
        page = <CheckoutSuccess />;
        break;
      case "/checkout/cancel":
        page = <CheckoutCancel />;
        break;
      case "/signin":
        page = <SignIn />;
        break;
      case "/register":
        page = <Register />;
        break;
      default:
        page = <ComingSoon />;
    }
  }

  return (
    <>
      {!loaderGone && (
        <Loader done={ready && minDone} onExited={() => setLoaderGone(true)} />
      )}

      {ready &&
        (isAdminRoute ? (
          isAdminUser ? (
            <Admin />
          ) : null
        ) : isAdminLogin ? (
          <AdminLogin />
        ) : (
          <>
            <Navbar route={route} />
            <main key={route} className="page-in">
              {page}
            </main>
            <ChatButton />
          </>
        ))}

      <GlobalLoader />
    </>
  );
}