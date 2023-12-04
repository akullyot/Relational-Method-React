import { Link }            from 'react-router-dom';
import Carousel            from 'react-bootstrap/Carousel';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import icon                from 'leaflet/dist/images/marker-icon.png';
import iconShadow          from 'leaflet/dist/images/marker-shadow.png';
import L                   from 'leaflet';

import pic1 from '../assets/images/office1.jpg';
import pic2 from '../assets/images/office2.jpg';
import pic3 from '../assets/images/office3.jpg';


export default function Location () {
    //Purpose: holds the lat/long of the office
    const position = [41.813430,-88.164620];
    let DefaultIcon = L.icon({
        iconUrl: icon,
        shadowUrl: iconShadow
    });
    
    L.Marker.prototype.options.icon = DefaultIcon;
    return(
        <div>
            <div className='heroSlider'>
            <Carousel >
                <Carousel.Item>
                    <img
                    className="d-block w-100"
                    src={pic1}
                    alt="First slide"
                    />
                    <Carousel.Caption>
                    <h5>Relational Method Office</h5>
                    <p>4320 Winfield Rd Suite 200 Warrenville, IL, 60555</p>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img
                    className="d-block w-100"
                    src= {pic2}
                    alt="Second slide"
                    />
                    <Carousel.Caption>
                    <h5>Relational Method Office</h5>
                    <p>4320 Winfield Rd Suite 200 Warrenville, IL, 60555</p>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img
                    className="d-block w-100"
                    src={pic3}
                    alt="Third slide"
                    />
                    <Carousel.Caption>
                    <h5>Relational Method Office</h5>
                    <p>
                        4320 Winfield Rd Suite 200 Warrenville, IL, 60555
                    </p>
                    </Carousel.Caption>
                </Carousel.Item>
                </Carousel>
            </div>
            <section id="mapHolder">
            <h2 className="sectionHeader"> Relational Method Office Address </h2>
                <h4 > Relational Method Office <br/> 4320 Winfield Rd Suite 200 Warrenville, IL, 60555 </h4>

                <MapContainer center={position} zoom={14} scrollWheelZoom={false} style={{'height': '400px', 'width':'100%', 'marginTop': '30px', "zIndex":'0'}}>
                    <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={position}>
                    <Popup>
                        Relational Method Office <br/> 4320 Winfield Rd Suite 200 Warrenville, IL, 60555
                    </Popup>
                    </Marker>
                </MapContainer>
            </section>

            <section className='finalSectionConsult' data-aos="fade">
                <h2> Ready to Take on Creating a New Method of Relating? </h2>
                <h4> If Relational Method seems like a  good fit for you, your partner(s), or your family, please use the link below to schedule a free, 15 minute consultation.  I look forward to hear from you and thank you for considering Relational Method, PLLC </h4>
                <div className="wrapper purple">
                        <Link to="/contact"> <i className="fa-regular fa-calendar"></i> Schedule a Consultation</Link>
                </div>
            </section>
        </div>
    )
};
