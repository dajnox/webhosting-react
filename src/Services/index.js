import './Stylee.css';

import slika1 from '../images/icons/sl1.png';
import slika3 from '../images/icons/sl3.png';

function Services() {
    return (
        <div className="services">
            <div className="container">
                <div className="main-title text-center col-lg-6 col-sm-4">
                    <h2>Our pricing plans</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna</p>
                </div>
                <div className="row">
                    <div className="col-md-4 col-lg-4 col-sm-4">
                        <div className="card">
                            <div className="card-header text-center">
                                <h4 className="card-title">Game Hosting</h4>

                                <img className="img-fluid card-img" src={slika1} alt="slika" />
                            </div>

                            <div className="card-body">
                                <ul>
                                    <div className="col-9">
                                        <div className="card-price">
                                            <li><strong>$6.32</strong></li>
                                        </div>
                                        <li><strong>10GB</strong> storage</li>
                                        <li><strong>99.9%</strong> uptime</li>
                                        <li><strong>200 GB</strong> bandwidth</li>
                                        <li><strong>1</strong> Free Domain include</li>

                                    </div>
                                </ul>
                                <div className="card-footer">
                                    <a href="" className="btn btn-primary">Buy now</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 col-lg-4 col-sm-4">
                        <div className="card card-active">
                            <div className="card-header text-center">
                            <span class="badge badge-warning">Best option</span>
                                <h4 className="card-title">Cloud Hosting</h4>

                                <img className="img-fluid card-img" src={slika1} alt="slika" />
                            </div>

                            <div className="card-body">
                                <ul>
                                    <div className="col-9">
                                        <div className="card-price">
                                            <li><strong>$12.76</strong></li>
                                        </div>
                                        <li><strong>60GB</strong> storage</li>
                                        <li><strong>99.9%</strong> uptime</li>
                                        <li><strong>1 TB</strong> bandwidth</li>
                                        <li><strong>1</strong> Free Domain include</li>

                                    </div>
                                </ul>
                                <div className="card-footer">
                                    <a href="" className="btn btn-primary">Buy now</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 col-lg-4 col-sm-4">
                        <div className="card">
                            <div className="card-header text-center">
                                <h4 className="card-title">Mail Hosting</h4>

                                <img className="img-fluid card-img" src={slika3} alt="slika" />
                            </div>

                            <div className="card-body">
                                <ul>
                                    <div className="col-9">
                                        <div className="card-price">
                                            <li><strong>$2.98</strong></li>
                                        </div>
                                        <li><strong>10GB</strong> storage</li>
                                        <li><strong>99.9%</strong> uptime</li>
                                        <li><strong>200 GB</strong> bandwidth</li>
                                        <li><strong>1</strong> Free Domain include</li>

                                    </div>
                                </ul>
                                <div className="card-footer">
                                    <a href="" className="btn btn-primary">Buy now</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Services;