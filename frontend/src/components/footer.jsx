import whatsappImage from '../assets/whatsapp.png';
import instagramImage from '../assets/instagram.png';

function footer() {
    return (
        <>
            <footer className="site-footer">
                <h2>Contact us</h2>
                <div className="footer-links">
                    <a href="https://wa.me/56911532224">
                        <img src={whatsappImage} alt="" /> WhatsApp
                    </a>
                    <a href="">
                        <img src={instagramImage} alt="" /> Instagram
                    </a>
                </div>
                <p>Los datos de contacto son de ejemplo.</p>
            </footer>
        </>
    );
}

export default footer