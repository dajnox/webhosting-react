import './stylee.css';

function Features() {
    return (
        <div className="faqs">
            <div className="container">
                <div className="main-title text-center col-lg-6 col-sm-4">
                    <h2>About us Questions</h2>
                    <p>Here is questions about us and us services</p>
                </div>
            <div className="panel-group" id="faqsexam" role="tablist" aria-multiselectable="true">
            <div className="panel panel-default">
                    <div className="panel-heading" role="tab" id="headingOne">
                        <h4 className="panel-title">
                            <a className="collapsed" role="button" data-toggle="collapse" data-parent="#faqsexam" href="#collapseOne" aria-expanded="false" aria-controls="collapseOne">What are we doing?<span></span></a>
                        </h4>
                    </div>
                    <div id="collapseOne" className="panel-collapse collapse" role="tabpanel" aria-labelledby="headingOne">
                        <div className="panel-body">
                        Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
                        </div>
                    </div>
                </div>
                
                <div className="panel panel-default">
                    <div className="panel-heading" role="tab" id="headingTwo">
                        <h4 className="panel-title">
                            <a className="collapsed" role="button" data-toggle="collapse" data-parent="#faqsexam" href="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">How ti can order server?<span></span></a>
                        </h4>
                    </div>
                    <div id="collapseTwo" className="panel-collapse collapse" role="tabpanel" aria-labelledby="headingTwo">
                        <div className="panel-body">
                        Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
                        </div>
                    </div>
                </div>
                <div className="panel panel-default">
                    <div className="panel-heading" role="tab" id="headingThree">
                        <h4 className="panel-title">
                            <a className="collapsed" role="button" data-toggle="collapse" data-parent="#faqsexam" href="#collapseThree" aria-expanded="false" aria-controls="collapseThree">Do you sell discord bots?<span></span></a>
                        </h4>
                    </div>
                    <div id="collapseThree" className="panel-collapse collapse" role="tabpanel" aria-labelledby="headingThree">
                        <div className="panel-body">
                        Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
                        </div>
                    </div>
                </div>
                <div className="panel panel-default">
                    <div className="panel-heading" role="tab" id="headingFour">
                        <h4 className="panel-title">
                            <a className="collapsed" role="button" data-toggle="collapse" data-parent="#faqsexam" href="#collapseFour" aria-expanded="false" aria-controls="collapseFour">Why are we best?<span></span></a>
                        </h4>
                    </div>
                    <div id="collapseFour" className="panel-collapse collapse" role="tabpanel" aria-labelledby="headingFour">
                        <div className="panel-body">
                        Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    </div>
    )
}

export default Features;