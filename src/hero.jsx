import Denia from "./images/Denia.png";
import Dark_Form from "./images/Dark_Form.png";
import wuwaL from "./images/wuwaL.webp";
import stars from "./images/stars.png";
import leftIcon from "./images/denia_left_icon.png";
import rightIcon from "./images/denia_right_icon.png";


export default function Hero() {
    return (
        <header className="hero">
            <div className="header-content">
                <div className="header-text">
                    <p className="subtitle">STARTORCH ACADEMY</p>
                    <div className="header-nameplate">
                        <h1>DENIA</h1>
                        <img src={stars} alt="Five stars" className="header-stars" />
                        <div className="header-icons">
                            <img src={leftIcon} alt="Left character icon" />
                            <img src={rightIcon} alt="Right character icon" />
                        </div>
                    </div>
                    <p>"Dark Cores, bright smile - Denia's style!"</p>
                </div>
                <div className="header-images">
                    <img src={Denia} alt="Denia smiling" className="header-image" />
                    <img src={Dark_Form} alt="Denia dark form" className="header-image2" />
                </div>
                <img src={wuwaL} alt="Game logo" className="header-top-image" />
            </div>
        </header>
    );
}
