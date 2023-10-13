import Container                  from 'react-bootstrap/Container';
import Row                        from 'react-bootstrap/Row';
import Col                        from 'react-bootstrap/Col';
import logo                       from '../assets/images/relationMethodLogo.svg';
import { Link }  from 'react-router-dom';



export default function Footer() {
    return(
    <div>
        <div id="footer">
                <section id = "footerLogo">
                    <img id = "footerLogoSVG" src={logo} alt='Relational-Method-Logo'/>
                </section>
                <Container id="footerLinks">
                    <Row>
                        <Col sm={12} lg={4}>
                            <h2> Information </h2>
                            <ul>
                                <li>
                                    <i className="fa-regular fa-dollar"></i>
                                    <Link  to='/insurance'> Insurance and Rates</Link>
                                </li>
                                <li>
                                    <i className="fa-solid fa-clock"></i>
                                    <h2>Hours of Operation </h2>
                                    <p> <span className = 'weekDay'>Monday</span> 10am to 7pm </p>
                                    <p> <span className = 'weekDay'>Tuesday</span> 10am to 7pm</p>
                                    <p><span className = 'weekDay'>Wednesday </span> 10am to 6pm </p>
                                    <p><span className = 'weekDay'>Thursday </span> 10am to 7pm </p>
                                </li>
                            </ul>
                        </Col>
                        <Col sm={12} lg={4}>
                            <h2> Contact </h2>
                            <ul>
                                <li>  
                                    <i className="fa-solid fa-person"></i>
                                    <p> Ashley Ullyot, LMFT (She, Her, Hers) </p>
                                </li>
                                <li> 
                                    <i className="fa-solid fa-envelope"></i>
                                    <a href = "mailto: ashleyu@relationalmethod.com">ashleyu@relationalmethod.com</a>
                                    
                                </li>
                                <li>
                                    <i className="fa-solid fa-phone"></i> 
                                    <a href="tel:708-918-4293">708-918-4293</a>
                                    
                                </li>
                                <li>
                                    <i className="fa-solid fa-location-dot"></i>
                                    <a href = "https://www.google.com/maps/place/4320+Winfield+Rd+%23200,+Warrenville,+IL+60555/@41.8086593,-88.1712397,17z/data=!3m1!4b1!4m6!3m5!1s0x880ef8a085b817d5:0x2012b028e05e3c2c!8m2!3d41.8086593!4d-88.1686648!16s%2Fg%2F11mbn88mhh?entry=ttu">  4320 Winfield Road, Suite 200 Warrenville, IL, 60555</a>
                                </li>
                                <li>
                                    <i className="fa-brands fa-instagram"></i>
                                    <a href = " https://www.instagram.com/relationalmethodpllc/"> Relational Method Instagram</a>
                                
                                </li>
                            </ul>
                        </Col>
                        <Col sm={12} lg={4}>
                            <h2> Therapy Services </h2>
                            <ul>
                                <li>
                                    <i className="fa-solid fa-hand-holding-heart"></i>
                                    <Link  to='/services'> Individual Therapy</Link>

                                </li>
                                <li>
                                    <i className="fa-solid fa-child"></i>
                                    <Link  to='/services'> Child and Adolescent Therapy</Link>
                                </li>
                                <li>
                                    <i className="fa-solid fa-person"></i>
                                    <Link  to='/services'> Adult Therapy</Link>
                                </li>
                                <li> 
                                    <i className="fa-solid fa-hand-holding-hand"></i>
                                    <Link  to='/services'> Couples Therapy</Link>
                                </li>
                                <li> 
                                    <i className="fa-solid fa-people-group"></i>
                                    <Link  to='/services'> Family Therapy</Link>
                                </li>
                            </ul>
                        </Col>
                    </Row>
                </Container>
                <script src="https://unpkg.com/@dotlottie/player-component@latest/dist/dotlottie-player.mjs" type="module"></script> 

        </div>
        <h5 id="footerNav"> Website design by: <a href="https://github.com/akullyot"> Annie Ullyot</a> </h5>
    </div>

    )
};