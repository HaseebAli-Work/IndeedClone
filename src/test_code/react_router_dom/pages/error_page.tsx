import '../styleSheets/notFoundstyle.css'; // Import the CSS for animation

const RouteNotFound = () => {
    return (
        <div className=" p-[20px] text-center m-[10px] rounded-[20px] border-dotted border-4 border-gray-300 shadow-lg">
            
            <div className="not-found-container">
                <div className="astronaut">
                    <div className="body"></div>
                    <div className="helmet"></div>
                    <div className="legs"></div>
                </div>
                <div className="stars"></div>
                <p className="message">Whoops! Looks like you're lost in space... <br /> Route is not correct!</p>

            </div>
        </div>

    );
};

export default RouteNotFound;
