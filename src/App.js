//Import all required hooks and libraries
import { Fragment, useEffect, useState }                 from 'react'
import { BrowserRouter as Router, Link, Routes, Route }  from 'react-router-dom';
import AOS                                               from 'aos';


//Import all Components Used
import Home                    from './Components/Home';
import AboutMe                 from './Components/AboutMe';
import Contact                 from './Components/Contact';
import Insurance               from './Components/Insurance';
import Services                from './Components/Services';
import Location                from './Components/Location';
import Footer                  from './Components/Footer';
import ScrollToTop             from './Components/ScrollToTop';

//Import all media
import logo from './assets/images/relationMethodLogo.svg';


//Import all needed CSS Pages
import './App.css';


function App() 
{
  useEffect(() => 
  {
      AOS.init();
  }, [])
  //State Variables
    //Purpose: These three states handle hamburger functionality
    let [linksFading, setLinksFading] = useState(false);
    let [navLinkOpen, setNavLinkOpen] = useState(false);
    let [hamburgerToggle, setHamburgerToggle] = useState(false);
  //Clicking Functions
  const handleHamburgerClick = () => {
    setLinksFading(!linksFading);
    setNavLinkOpen(!navLinkOpen);
    setHamburgerToggle(!hamburgerToggle);
  };
  return (
    <div className="App">
      <Router basename='/'>
        <ScrollToTop />
        <nav>
          <div className="logo">
              <img id='logoSVG' src={logo} alt="Relational-Method-Logo"/>
          </div>
          <h4 id="navbarTitle">Relational Method PLLC</h4>
          <div onClick={handleHamburgerClick} className={hamburgerToggle ? 'hamburger toggle': 'hamburger'} >
              <div className="line1"></div>
              <div className="line2"></div>
              <div className="line3"></div>
          </div> 
          <ul className={navLinkOpen ? 'nav-links open': 'nav-links'}>
              <li className={linksFading ? 'fading': null}><Link  className='navLink' to='/'>Home</Link></li>
              <li className={linksFading ? 'fading': null}><Link  className='navLink' to='/aboutme'>About Me</Link></li>
              <li className={linksFading ? 'fading': null}><Link  className='navLink' to='/services'>Services</Link></li>
              <li className={linksFading ? 'fading': null}><Link  className='navLink' to='/location'>Location</Link></li>
              <li className={linksFading ? 'fading': null}><Link  className='navLink' to='/insurance'>Insurance/Rates</Link></li>
              <li className={linksFading ? 'fading': null}><Link  className='navLink' id = "contact-button" to='/contact'>Contact</Link></li>
          </ul>
        </nav>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/AboutMe' element={<AboutMe />}/>
          <Route path='/Services' element={<Services />}/>
          <Route path='/Location' element={<Location />}/>
          <Route path='/Insurance' element={<Insurance />}/>
          <Route path='/Contact' element={<Contact />}/>
        </Routes>
        <Footer/>
    </Router>
    </div>
  
  );
}

export default App;
