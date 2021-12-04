import '../Header/Bootstrap.css';
import './stylee.css';
import '../Header/Responsive.css';

function Domain() {
    return (
        
        <div className="findnewdomainname">
            <div className="container">
                <div className="maintitledomain">
                    <h2>Search for Domain</h2>
                    <p>Find perfect domain</p>
                </div>
                <div class="domain-search-holder">
                    <form action="" id="domain-search" class="wow fadeIn" data-wow-delay="0.5s">
                    <input id="icon_prefix" type="text" placeholder="Find  your new domain name" class="validate" />
                        <select tabindex="-1" class="select2-hidden-accessible" aria-hidden="true">
                        <option value="com">com</option>
                        <option value="net">net</option>
                        <option value="eu">eu</option>
                        <option value="org">org</option>
                        <option value="info">info</option>
                        <option value="online">online</option>
                        </select>
                        <span class="inline-button">
                        <button id="search-btn" type="submit" name="submit" value="Search"> Check</button>
                    </span>
                    <ul>
                        <li>.com</li>
                        <li>.net</li>
                        <li>.eu</li>
                        <li>.org</li>
                        <li>.info</li>
                        <li>.online</li>
                    </ul>
                    </form>
                </div>
            </div>

            
        </div>
        
        
        
        
      
    );
  }
  
  export default Domain;