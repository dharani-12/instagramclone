import Feed from "../components/Feed";
import Sidebar from "../components/Sidebar";
import Suggestion from "../components/Suggestion";

function Home() {
    return(
        <div className="container-fluid">
            <div className="row">
        
                {/* SIDEBAR */}
                <div className="col-md-2 d-none d-md-block vh-100 position-sticky top-0">
                    <Sidebar />
                </div>

                {/* FEED */}
                <div className="col-md-6 col-12">
                    <Feed/>
                </div>

                {/* SUGGESTION */}
                <div className="col-md-4 d-none d-md-block vh-100 position-sticky top-0">
                    <Suggestion />
                </div>

            </div>

        </div>
    )
    
};


export default Home;