
import headerVideo from '../assets/videos/homeVideoHeader.mp4';
import quoteVideo  from '../assets/videos/homeVideoQuote.mp4';
import adultIcon   from '../assets/images/icons/adultIcon.png';
import teenIcon    from '../assets/images/icons/teenIcon.png';
import indIcon     from '../assets/images/icons/individualIcon.png';
import coupleIcon  from '../assets/images/icons/coupleIcon.png';
import familyIcon  from '../assets/images/icons/familyIcon.png';



import { useEffect }       from 'react';
import { Link }            from 'react-router-dom';
import AOS                 from 'aos';
import Container           from 'react-bootstrap/Container';
import Row                 from 'react-bootstrap/Row';
import Col                 from 'react-bootstrap/Col';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import L from 'leaflet';


import '../videoHeader.css'
import 'aos/dist/aos.css';



export default function Home () {
    //beginning my scrolling animations
    useEffect(() => 
    {
        AOS.init();
    }, [])
    //Purpose: holds the lat/long of the office
    const position = [41.813430,-88.164620];
    let DefaultIcon = L.icon({
        iconUrl: icon,
        shadowUrl: iconShadow
    });
    
    L.Marker.prototype.options.icon = DefaultIcon;
    return(
        <div>
		<section id="videoHeader"  data-aos="fade-in-right">
			<div id="overlayText" >
				<h2> RELATIONAL METHOD</h2>
				<h1> READY TO FIND YOUR NEW METHOD OF RELATING? </h1>
				<h4> Offering both in-person and online therapy to individuals, couples, and families residing in Warrenville and surrounding Illinois areas</h4>
				<div className="wrapper">
					<Link to="/contact"> <i className="fa-regular fa-calendar"></i> Schedule a Consultation</Link>
				</div>
			</div>
			<video src={headerVideo} className="fullSectionVid"  autoPlay loop muted>
			</video>
		</section>
		<section id="servicesOfferedCards">
            <Container fluid>
                <Row>
                    <Col md={6} lg={2} className="holder">
                    <Link to='/services' className="largeLinkCard">
                        <span className="iconTitle"><img className="icon" src={indIcon} data-aos="fade-right"/>
                            <span id="title"> Individual Therapy </span>
                            </span>
                        <h4> For myself </h4>
                        <h4 className="hoverUnderline"> <i className="fa-solid fa-arrow-right"></i> Learn more </h4>
			        </Link>
                    </Col>
                    <Col md={6} lg={2}  className="holder">
                        <Link to="/services" className="largeLinkCard">
                            <span className="iconTitle">
                                <img className="icon" src={teenIcon} data-aos="fade-right"/>
                                <span id="title"> Children's Therapy </span>
                            </span>
                            <h4> For my child (Ages 6-17)</h4>
                            <h4 className="hoverUnderline"> <i className="fa-solid fa-arrow-right"></i> Learn more </h4>
                        </Link>
                    </Col>
                    <Col md={6} lg={2}  className="holder">
                        <Link to="/services" className="largeLinkCard">
                            <span className="iconTitle">
                                <img className="icon" src={teenIcon} data-aos="fade-right"/>
                                <span id="title"> Adolescent Therapy </span>
                            </span>
                            <h4> For my child (Ages 6-17)</h4>
                            <h4 className="hoverUnderline"> <i className="fa-solid fa-arrow-right"></i> Learn more </h4>
                        </Link>
                    </Col>
                    <Col md={6} lg={2} className="holder">
                        <Link to="/services" className="largeLinkCard">
                            <span className="iconTitle">
                                <img className="icon" src={adultIcon} data-aos="fade-right"/>
                                <span id="title"> Adult Therapy </span>
                            </span>
                            <h4> For individuals over 18 </h4>
                            <h4 className="hoverUnderline"> <i class="fa-solid fa-arrow-right"></i> Learn more </h4>
                        </Link>
                    </Col>
                    <Col md={6} lg={2}  className="holder">
                        <Link to='/services' className="largeLinkCard">
                            <span className="iconTitle"><img className="icon" src={coupleIcon} data-aos="fade-right"/>
                                <span id="title"> Couples Therapy </span>
                            </span>
                            <h4> For my partner(s) and me </h4>
                            <h4 className="hoverUnderline"> <i className="fa-solid fa-arrow-right"></i> Learn more </h4>
                        </Link>
                    </Col>
                    <Col md={6} lg={2}  className="holder">
                        <Link to="/services" className="largeLinkCard">
                            <span className="iconTitle">
                                <img className="icon" src={familyIcon} data-aos="fade-right"/>
                                <span id="title"> Family Therapy </span>
                            </span>
                            <h4> For my family and me </h4>
                            <h4 className="hoverUnderline"> <i className="fa-solid fa-arrow-right"></i> Learn more </h4>
                        </Link>
                    </Col>
                </Row>
            </Container>
		</section>
		<section id="aboutAshley" data-aos="fade">
            <div className="whitebackground">
			<Container fluid>
                <Row>
                    <Col>
                        <div className="heading-frame">
                            <h2 id="frameNote">Ashley Ullyot <br/><span> Owner and Founder</span> </h2>
                        </div>
                    </Col>
                    <Col>
                        <div id="aboutMe">
                            <h2> Do you find yourself facing challenges or emotional difficulties that are making it hard to relate to yourself and those you love? I'm here to listen and help create a relational method best suited for <i> you </i>. </h2>
                            <h4>Relationships are complex. We have them within ourselves and with others. In some moments, we may feel connected, confident, and comfortable. Other times we may feel distant, unheard, and hurt. </h4>
                            <h4> Through creativity and warmth, I work to help my clients find their best method of relating. Whether the therapy is one-on-one, a family, or couple, I can help you work through roadblocks preventing you from reaching your goals and equilibrium.</h4>
                            <h4>Together, we can find your method of re-creating the relational moments you desire most.</h4>
                        </div>
                    </Col>
                </Row>
                <Row>
                    <Col id="mainAboutLinkWrapper">
                            <div className="wrapper purple">
                                <Link to="/aboutme"> <i className="fa-solid fa-plus"></i> Learn More About Me</Link>
                            </div>
                    </Col>
                </Row>
            </Container>
            </div>
        </section>
        <section className="quickLinks" data-aos="fade">
            <h2 className="sectionHeader"> About Me <span> Quick Links </span> </h2>
            <h4> As a therapist, I value providing my clients with transparency and ample information about my methods and philosophy. Below, you can navigate to each section to learn more about my approach.</h4>
            <ul className="cards">
				<li className="cards__item">
                    <div className="card">
                        <div className="card__image card__image--0"></div>
                        <div className="card__content">
                            <div className="card__title"> Areas of Focus </div>
                            <p className="card__text">Including: Attachment Related Stressors, Anxiety, Depression, Adjustment Disorder, Trauma, Communication Stressors, Life Transitions, Relationship Stressors,LGBTQIA+, Kink/Sexual Diversity</p>
                            <div className="wrapper purple">
                                <Link to="/aboutme"> <i className="fa-solid fa-plus"></i> Learn More</Link>
                            </div>
                        </div>
                    </div>
				</li>
                <li className="cards__item">
					<div className="card">
						<div className="card__image card__image--2"></div>
						<div className="card__content">
                            <div className="card__title"> Philosophy of My Approach </div>
                            <p className="card__text"> I believe that each person is deserving of fulfillment in every relationship. To attain that, we need to recognize the complexity of relationships within ourselves and with others. My approach is viewing the relationships we have with others and ourselves as cycles. Some cycles can help us to go about our days and overcome stressful life events. Over time however, some cycles may no longer be serving us and lead to undesirable outcomes. Together we can modify these cycles to promote connection and a better understanding of oneself.   </p>
                            <div className="wrapper purple">
                                <Link to="/aboutMe"> <i className="fa-solid fa-plus"></i> Learn More</Link>
                            </div>
						</div>
					</div>
				</li>
				<li className="cards__item">
				    <div className="card">
					    <div className="card__image card__image--1"></div>
					    <div className="card__content">
					        <div className="card__title">Clinical Approaches</div>
					        <p class="card__text">Including: Attachment Based, Culturally Sensitive, Family Systems, Strength Based, Person Centered, Play Therapy, Trauma Informed, Narrative, Structural Family Therapy, Solution Focused Therapy, Experiential, Cognitive Behavioral Therapy, Feminist Based Models, Collaborative</p>
					        <div className="wrapper purple">
						        <Link to="/aboutme"> <i className="fa-solid fa-plus"></i> Learn More</Link>
					        </div>
					    </div>
				    </div>
				</li>
			</ul>
        </section>
        <section id="videoHeader" style={{'margin':'60px 0'}}>
			<div id="overlayText"  data-aos="fade-in">
            <h1> “Being the <i style={{'margin':'25px', 'color':'#9CD08F'}}>'best you can be'</i>  is really only 
					 possible when you are deeply connected to 
					 another. Splendid isolation is for <i>planets</i>, 
					not <i>people</i>.”
            </h1>
					<h4> ~ Sue Johnson, Love Sense: The Revolutionary New Science of Romantic Relationships </h4>
				<div className="wrapper">
					<Link to="/contact"> <i className="fa-regular fa-calendar"></i> Schedule a Consultation</Link>
				</div>
			</div>
			<video id="video0" src={quoteVideo} className="fullSectionVid"  autoPlay loop muted>
			</video>
		</section>
        <section className="quickLinks" style={{'marginTop':'0'}} data-aos="fade">
            <h2 className="sectionHeader"> Providing Both Telehealth and In-Person Sessions</h2>
            <h4> I am accepting individuals, couples, and families for either in-person or telehealth therapy sessions. </h4>
            <ul className="cards">
				<li className="cards__item two">
                    <div className="card">
                        <div className="card__image card__image--3"></div>
                        <div className="card__content">
                            <div className="card__title"> Teleheath </div>
                            <p className="card__text"> I'm proud to offer a safe and convenient option for getting behavioral health care at home. If this appeals to you, please click the link below to learn more.  </p>
                            <div className="wrapper purple">
                                <Link to="/location"> <i className="fa-solid fa-plus"></i> Learn More</Link>
                            </div>
                        </div>
                    </div>
				</li>
                <li className="cards__item two">
					<div className="card">
						<div className="card__image card__image--4"></div>
						<div className="card__content">
                            <div className="card__title"> In-person (Warrenville) </div>
                            <p className="card__text"> In person appointments are available for couples, individuals, and families through my Warrenville office space. To Learn more about the space, please click the link below. </p>
                            <div className="wrapper purple">
                                <Link to="/location"> <i className="fa-solid fa-plus"></i> Learn More</Link>
                            </div>
						</div>
					</div>
				</li>
			</ul>
            <h2 className="sectionHeader"> Relational Method Office Address </h2>
            <h4 > Relational Method Office <br/> 4320 Winfield Dr Suite 200 Warrenville, IL, 60555 </h4>

            <MapContainer center={position} zoom={14} scrollWheelZoom={false} style={{'height': '400px', 'width':'100%', 'marginTop': '30px', "zIndex":'0'}}>
                <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position}>
                <Popup>
                    Relational Method Office <br/> 4320 Winfield Dr Suite 200 Warrenville, IL, 60555
                </Popup>
                </Marker>
            </MapContainer>
        </section>
        <section className='finalSectionConsult' data-aos="fade-in">
            <h2> Ready to Take on Creating a New Method of Relating? </h2>
            <h4> If Relational Method seems like a  good fit for you, your partner(s), or your family, please use the link below to schedule a free, 15 minute consultation.  I look forward to hear from you and thank you for considering Relational Method, PLLC </h4>
            <div className="wrapper purple">
					<Link to="/contact"> <i className="fa-regular fa-calendar"></i> Schedule a Consultation</Link>
            </div>
        </section>

        </div>
    );
};


