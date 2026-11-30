import whatsappImage from '../assets/whatsapp.png';

function footer() {
    return (
        <>
            <h1 className="center"> Contactanos en </h1>
            <div className="horizontal">
                <a href="https://wa.me/56911532224">
                    <img src={whatsappImage} alt="WhatsApp" style={{ width: '40px', height: '40px' }} /> Whatsapp
                </a>
            </div>
            <p> Estos datos no son reales.</p>
        </>
    );
}

export default footer