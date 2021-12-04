import '../Header/Bootstrap.css';
import './stylee.css';
import '../Header/Responsive.css';

import icon1 from '../images/icons/Layer 24.png';
import icon2 from '../images/icons/Layer 22.png';
import icon3 from '../images/icons/Layer 23.png';


function Benefiti() {
    return (
        <div className="benefiti">
            <div className="container">
            <div className="main-title text-center col-lg-6 col-sm-4">
                        <span>cloud hosting</span>
                        <h2>Why Choose This Package</h2>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>
                    </div>
                <div className="row">
                    

                    <div class="col-lg-4 col-md-4 col-sm-4 col-xs-4">
                        <div class="benbox-container">
                            <img className="img-fluid benboxslika" src={icon1} alt="Ikona 1" />

                            <h4>99.9% Uptime Guaranted</h4>
                            <p>We Are making this generator onthe Internet Consectetur elit. Vesti at bulum nec odio.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-4 col-sm-4 col-xs-4">
                        <div class="benbox-container">
                            <img className="img-fluid benboxslika" src={icon2} alt="Ikona 1" />

                            <h4>Safe And Secured</h4>
                            <p>We Are making this generator onthe Internet Consectetur elit. Vesti at bulum nec odio.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-4 col-sm-4 col-xs-4">
                        <div class="benbox-container">
                            <img className="img-fluid benboxslika" src={icon3} alt="Ikona 1" />

                            <h4>Our Dedicated Support</h4>
                            <p>We Are making this generator onthe Internet Consectetur elit. Vesti at bulum nec odio.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
  }
  
  export default Benefiti;