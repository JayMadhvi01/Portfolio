/**
 * copyright 2025 JayMadhvi
 * license Apache 2.0
 */

/**
 * 
 * Node Modules 
 * 
 */


/**
 * Register
 */



/**
 * Components
*/

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Review from "./components/Review";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { element } from "prop-types";

const App = () => {
   
    return (
        <>
            <Header />
            <main>
                <Hero />
                <About />
                <Skills />
                <Work />
                <Review />
                <Contact />
            </main>
            <Footer />
        </>
    )
}

export default App;

