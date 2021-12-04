import './stylee.css';

import slika1 from '../images/icons/support.png';

function Promo() {
    return(

        <div className="promo">
            <div className="container">
                <div className="row">
                    <div className="col-md-7">
                        <h3>Support 24/7h For You</h3>
                        <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis rupti quos dolores et quas molestias excepturi sint occaecati cupiditate non ulpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga</p>
                        <a href="#" className="btn btn-primary-outline">Chat with Support <i className="fas fa-location-arrow"></i></a>
                    </div>
                    <div className="col-md-5">
                        <img src={slika1} className="img-fluid"  alt="slika 1" />
                    </div>
                    
                    <div className="col-sm-2">
                        
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Promo;