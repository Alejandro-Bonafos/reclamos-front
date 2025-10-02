import { Link } from "react-router-dom";
import styles from '../../../styles/Header.module.css';
import Navbar from "./Nav";

const Header = () => {
  return (
    <header id="hader" className={styles.header}>
       <Navbar/>
      <div>
        <Link to="">
          <section className={styles.heroBanner}>
            
          </section>
        </Link>
      </div>
    </header>
  );
};

export default Header;


