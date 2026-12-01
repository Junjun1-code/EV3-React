import whatsappImage from '../assets/whatsapp.png';
import instagramImage from '../assets/instagram.png';

function footer() {
    return (
        <>
            <div className='vertical'>
                <h1 className="center"> Contact us at </h1>
                <div className="horizontal">
                    <a href="https://wa.me/56911532224">
                        <img src={whatsappImage} alt="WhatsApp" style={{ width: '40px', height: '40px' }} /> Whatsapp
                    </a>
                </div>
                <div className="horizontal">
                    <a href="">
                        <img src={instagramImage} alt="Instagram" style={{ width: '40px', height: '40px' }} /> Instagram
                    </a>
                </div>
                <p> These values aren't real </p>
            </div>
        </>
    );
}

export default footer