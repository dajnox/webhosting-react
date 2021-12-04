import './Bootstrap.css';
import './Header.css';
import './Responsive.css';

import bannerheader1 from '../images/banners/banner_main.png';

function Header() {
    return (
        <div className="header">
            <div className="container">
                <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="nav navbar-nav ml-auto">
                    <li className="nav-item active">
                        <a className="nav-link" href="">Home <span className="sr-only">(current)</span></a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="">Cloud Hosting</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="">Domains</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="">Game Hosting</a>
                    </li>

                    <li className="nav-item">
                    <a className="btn btn-outline-light mr-3" style={{marginLeft: 3 + 'rem'}} href="">Client Area</a>
                    </li>
                    <li className="nav-item dropdown">
                        <a className="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                        Account
                        </a>
                        <div className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                        <a className="dropdown-item" href="#">Sign up</a>
                        <a className="dropdown-item" href="#">Sign in</a>
                        </div>
                    </li>
                    </ul>
                </div>
                </nav>


                <div className="header-content">
                    <div className="col-lg-6 col-sm-6 col-md-6 col-xs-6">
                        <div className="toptext-headTitle">
                            <h3>Powerfull VPS Hosting</h3>
                            <p className="toptext-subTitle">This Host offers high quality VPS hosting for your needs! All of our products are hosted on Intel Powered CPUs and include rapid/efficent support!</p>
                            <div className="topbutton-undertext">
                                <a className="btn-top btn-getstarted" href="#">Get started</a>
                                <a className="btn-top btn-learnmore" href="#">Learn more</a>
                            </div>
                        </div>
                    </div>
                    <div className="top-imagecontainer">
                        <div className="col-lg-4 col-sm-6 col-md-4 col-xs-6">
                            <img className="rick-animation" src={bannerheader1} alt="Banner 1" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        
        
      
    );
  }
  
  export default Header;