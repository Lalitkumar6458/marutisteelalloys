import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import TopInfo from "./TopInfo";
import ScrollTop from "./ScrollTop";
import Whatsappbtn from "./Whatsappbtn";

const Layout = ({ children }) => (
  <>
    <TopInfo />
    <Header />
    <main id="content">{children}</main>
    <Footer />
    <ScrollTop />
    <Whatsappbtn />
  </>
);

export default Layout;
