import styles from "../../styles/Home.module.css";
import AcordeonComoFunciona from "../componentes/AcordeonComoFunciona";
import useScrollToHash from "../hooks/useScrollToHash";
import ListaHorizontal from "../componentes/ListaUtil";
import { motion } from "framer-motion";
import { useRef } from "react";

const Home = () => {
    useScrollToHash(); // esto solo controla si se pasa un hash, no hace scroll por defecto

    // Animación reusable para las secciones
    const fadeUp = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <main id="home" className={styles.home}>
          <div className={styles.fondoDegradado}></div>
          <div className={styles.contenido}>
            
            {/* Presentación */}
            <motion.section
                className={styles.presentacion}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
            >
                <p>
                    Desde la Dirección de Voz Ciudadana, trabajamos para canalizar tus necesidades
                    y acercarlas a las áreas correspondientes para su resolución. ¡Estamos para ayudarte!
                </p>
            </motion.section>

            {/* Información */}
            <motion.section
                className={styles.informacion}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
            >
                <h4>Qué podés reclamar?</h4>
                <ListaHorizontal/>
            </motion.section>

            {/* Cómo funciona */}
            <motion.section
                id="funciona"
                className={styles.funciona}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
            >
                <h4>Información importante para tu reclamo</h4>
                <AcordeonComoFunciona/>
            </motion.section>

          </div>
        </main>
    );
};

export default Home;

