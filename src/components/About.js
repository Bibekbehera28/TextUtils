
export default function About({Mode}) {
    // const [myStyle, setMyStyle] = useState({
    //     color: "black",
    //     backgroundColor: "white"
    // })

    // const [btnText, setBtnText] = useState("Dark Mode")
    // const toggleStyle = () => {
    //     if (myStyle.color === "black") {
    //         setMyStyle({
    //             color: "white",
    //             backgroundColor: "black",
    //             border: "1px solid white"
    //         })
    //         setBtnText("Light Mode")
    //     } else {
    //         setMyStyle({
    //             color: "black",
    //             backgroundColor: "white",
    //             border: "1px solid black"
    //         })
    //         setBtnText("Dark Mode")
    //     }
    // }

    const myStyle = {
        color : Mode === "dark" ? "white" : "black",
        backgroundColor : Mode === "dark" ? "#393E46" : "white"
    }
    return (
        <div className="container" style={myStyle}>
            <h1 className="my-3">About Us</h1>
            <div className="accordion" id="accordionExample">
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header">
                        <button
                            style={myStyle}
                            className="accordion-button"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseOne"
                            aria-expanded="true"
                            aria-controls="collapseOne"
                        >
                            <bold>Our Mission</bold>
                        </button>
                    </h2>
                    <div
                        id="collapseOne"
                        className="accordion-collapse collapse show"
                        data-bs-parent="#accordionExample"
                    >
                        <div className="accordion-body">
                            Empowering Text, One Tool at a Time At Text Utils, our mission is to simplify and supercharge your text editing experience. Whether you're a student, developer, writer, or just someone who loves clean formatting, our tools are designed to help you transform, analyze, and optimize text effortlessly. We believe that great text tools should be fast, intuitive, and accessible to everyone.
                        </div>
                    </div>
                </div>
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header">
                        <button
                            style={myStyle}
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseTwo"
                            aria-expanded="false"
                            aria-controls="collapseTwo"
                        >
                           <bold>What We Offer</bold>
                        </button>
                    </h2>
                    <div
                        id="collapseTwo"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordionExample"
                    >
                        <div className="accordion-body">
                            Smart Utilities for Smarter Text Text Utils provides a suite of powerful features including case conversion, whitespace trimming, word and character counting, and more. Our tools are built to handle everyday text tasks with precision and speed. Whether you're cleaning up messy input or preparing content for publishing, Text Utils has you covered.
                        </div>
                    </div>
                </div>
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header">
                        <button
                            style={myStyle}
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseThree"
                            aria-expanded="false"
                            aria-controls="collapseThree"
                        >
                            <bold>Why Choose Us</bold>
                        </button>
                    </h2>
                    <div
                        id="collapseThree"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordionExample"
                    >
                        <div className="accordion-body">
                            We focus on performance and simplicity. Text Utils is lightweight, responsive, and built with user experience in mind. No clutter, no distractions—just the tools you need, right when you need them. Plus, we're constantly improving based on your feedback to make sure our platform evolves with your needs.
                        </div>
                    </div>
                </div>
            </div>
            {/* <div className="container my-3">
                <button onClick={toggleStyle} type="button" class="btn btn-primary">{btnText}</button>
            </div> */}
        </div>
    );
}
