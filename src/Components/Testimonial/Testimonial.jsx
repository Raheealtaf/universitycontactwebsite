import React, { useRef, useState } from 'react';
import './Testimonials.css';
import nexticon from '../../../edusity_assets/next-icon.png';
import backicon from '../../../edusity_assets/back-icon.png';
import user1 from '../../../edusity_assets/user-1.png';
import user2 from '../../../edusity_assets/user-2.png';
import user3 from '../../../edusity_assets/user-3.png';
import user4 from '../../../edusity_assets/user-4.png';

const Testimonial = () => {
    const slider = useRef(null);
    const [tx, setTx] = useState(0);
    const totalSlides = 4; // You have 4 slides

    const slideforward = () => {
        const maxTranslate = -25 * (totalSlides - 1); // Calculate max translate based on slide count
        if (tx > maxTranslate) {
            setTx(prevTx => prevTx - 25);
        }
    };

    const slidebackward = () => {
        if (tx < 0) {
            setTx(prevTx => prevTx + 25);
        }
    };

    React.useEffect(() => {
        if (slider.current) {
            slider.current.style.transform = `translateX(${tx}%)`;
        }
    }, [tx]);

    return (
        <div className='testimonials'>
            <img 
                src={nexticon} 
                alt="Next" 
                className='next-btn' 
                onClick={slideforward}
            />
            <img 
                src={backicon} 
                alt="Previous" 
                className='back-btn'
                onClick={slidebackward}
            />
            <div className="slider">
                <ul ref={slider}>
                    {[user1, user2, user3, user4].map((user, index) => (
                        <li key={`user-${index}`}>
                            <div className="slide">
                                <div className="userinfo">
                                    <img src={user} alt={`User ${index + 1}`} />
                                    <div>
                                        <h3>User {index + 1}</h3>
                                        <span>Software eng, UK</span>
                                    </div>
                                </div>
                                <p>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                                    Accusamus minima mollitia nulla hic cumque molestias expedita 
                                    dignissimos dolorem aliquam eaque, assumenda enim suscipit 
                                    rerum optio voluptatum! Nesciunt numquam assumenda unde!
                                    Voluptatum molestias expedita exercitationem eaque similique 
                                    ipsa cupiditate sed accusamus quos consequatur fugit porro 
                                    nulla minima esse dolorem quam perferendis corrupti optio 
                                    soluta laborum placeat distinctio culpa, rem facere? Voluptatum!
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Testimonial;