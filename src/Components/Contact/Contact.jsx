import React from 'react'
import './Contact.css'
import msg from "../../../edusity_assets/msg-icon.png"
import mail from "../../../edusity_assets/mail-icon.png"
import phone from "../../../edusity_assets/phone-icon.png"
import location from "../../../edusity_assets/location-icon.png"
import arrow from "../../../edusity_assets/white-arrow.png"

const Contact = () => {
    const [result, setResult] = React.useState("");

        const onSubmit = async (event) => {
          event.preventDefault();
          setResult("Sending....");
          const formData = new FormData(event.target);
      
          formData.append("access_key", "c843a7c3-6384-447a-bbd5-76f6764bbf1a");
      
          const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
          });
      
          const data = await response.json();
      
          if (data.success) {
            setResult("Form Submitted Successfully");
            setResult(data.message)
            event.target.reset();
          } else {
            console.log("Error", data);
            setResult(data.message);
          }
        };
  return (
    <div className='contact'>
        <div className="contact-col">
            <h3>Send us a message <img src={msg} alt="" /></h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum amet ducimus vitae voluptatum iure distinctio, quia, hic eum est ab odio temporibus adipisci quis optio incidunt recusandae rerum illo doloremque!
            Eos animi, sapiente consequatur amet fugit quos doloribus minima incidunt nostrum provident? Dolor alias architecto error modi eligendi odit perferendis, impedit eveniet omnis ducimus vero neque quibusdam, suscipit consequatur aspernatur.
            Sapiente modi neque accusantium officia iure ipsa veritatis magnam asperiores maiores quaerat. Libero labore praesentium corrupti accusantium blanditiis, odit laudantium doloremque aliquid rem sapiente facere saepe, recusandae eligendi exercitationem architecto!
            Quo, ab illo. Commodi aspernatur assumenda dicta, voluptatem expedita laboriosam delectus aliquam nam adipisci voluptas quibusdam dolorem excepturi totam deleniti ea exercitationem quod nobis magnam ipsam eligendi quisquam. Harum, voluptatum.
            Et ducimus ipsam cumque aliquid nisi pariatur nesciunt odit fugit, natus nihil expedita ipsa velit tenetur eaque, tempore suscipit autem minus, doloribus magni tempora. Omnis id delectus recusandae et eius!</p>
            <ul>
                <li>  <img src={mail} alt="" />
                    Contact@gmail.com
                </li>
                <li> <img src={phone} alt="" />  +92-44838883</li>
                <li>  <img src={location} alt="" /> 77 cambridge ave <br/> Ma 10922</li>
            </ul>
        </div>
        <div className="contact-col">
            <form onSubmit={onSubmit}>
                <label>Your Name</label>
                <input type="text" name="name" id="" placeholder='Enter Your name' required/>
                <label>Phone Number</label>
                <input type="tel" name="phone" id="" placeholder='Enter Phone number' required/>
                <label>Write your message here</label>
                <textarea name="message" rows="6" placeholder='Enter your message' required></textarea>
                <button type='submit' className='btn dark-btn'>Submit <img src={arrow} alt="" /></button>
            </form>
            <span>{result}</span>

        </div>
      
    </div>
  )
}

export default Contact
