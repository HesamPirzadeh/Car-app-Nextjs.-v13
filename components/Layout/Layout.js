import Link from "next/link";
import styles from "./Layout.module.css";
import React from "react";

function Layout({ children }) {
  return (
    <>
      <header className={styles.header}>
        <Link href="/">
          <h2>HESAM PR</h2>
          <p>Choose and Buy your car</p>
        </Link>
      </header>
      <div className={styles.container}>{children}</div>
      <footer className={styles.footer}>
        Hesamapp Next.js courses | BotoCar Project &copy;
      </footer>
    </>
  );
}

export default Layout;
