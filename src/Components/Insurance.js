import { Link }            from 'react-router-dom';
import AOS                 from 'aos';
import Container           from 'react-bootstrap/Container';
import Row                 from 'react-bootstrap/Row';
import Col                 from 'react-bootstrap/Col';
import Table               from 'react-bootstrap/Table';


export default function Insurance () {
    return(
        <div>
            <section id="insurance" data-aos="fade-in">
                <div className="insuranceBack">
                <h2 class="sectionHeader" style={{'marginTop':'-50px', 'marginBottom' : '50px'}}> Insurance and Rates</h2>
                <h2 style={{'textAlign':'center'}}> I am in-network provider for BCBS PPO & Choice plans, United Healthcare, and also offer self pay options.</h2>
                <h4 style={{'textAlign':'center'}}> As per the <a href='https://www.dol.gov/agencies/ebsa/laws-and-regulations/laws/no-surprises-act'> No Surpise Act </a>, you have the right to recieve a Good Faith estimate of what your services may cost.</h4>
                </div>

                <div className="insuranceBack">
                <h2 class="sectionHeader" style={{'marginTop':'-50px', 'marginBottom' : '50px'}}> Self Pay Rates</h2>
                <h2 style={{'textAlign':'center'}}> Self pay rates follow the CPT Codes for standardized outpatient psychotherapy sessions: </h2>
                <br></br>
                <Table striped bordered hover style={{'width': '80%', 'marginLeft': '10%'}}>
                    <thead>
                        <tr>
                        <th>CPT Code</th>
                        <th> Session Duration</th>
                        <th> Type of Session</th>
                        <th> Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>90837</td>
                            <td>60 minutes</td>
                            <td>Individual Psychotherapy Appointment</td>
                            <td> $150 </td>
                        </tr>
                        <tr>
                            <td>90834</td>
                            <td>45 minutes</td>
                            <td> Individual Psychotherapy Appointment</td>
                            <td> $112.50</td>
                        </tr>
                        <tr>
                            <td>90791</td>
                            <td> Typicall 60 minutes</td>
                            <td> Any Initial Appointment</td>
                            <td> $200</td>
                            </tr>
                        <tr>
                            <td>90847</td>
                            <td> Typically 60 minutes</td>
                            <td> Family Psychotherapy Appointment with Client Present</td>
                            <td> $150</td>
                        </tr>
                        <tr>
                            <td>90846</td>
                            <td> Typically 60 minutes</td>
                            <td>Family Psychotherapy without Client Present</td>
                            <td>$150</td>
                        </tr>
                    </tbody>
                </Table>
                <h2 style={{'textAlign':'center'}}> In addition, sliding scale rates are available. Please contact me to discuss more. </h2>

                </div>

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
