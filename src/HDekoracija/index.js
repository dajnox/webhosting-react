import '../Header/Bootstrap.css';
import './Stylee.css';


import headerdekor1 from '../images/banners/dekor1.png';
import headerdekor2 from '../images/banners/mt-1539-home-bg1.png';

function Dekoracija() {
    return (
        <div className="body">
            <div className="header-dekor2-cloud">
                <div className="col-lg-12 col-md-12">
                    <img src={headerdekor2} alt="Dekor 1" />
                </div>
            </div>  
            
        </div>
      
    );
  }
  
  export default Dekoracija;