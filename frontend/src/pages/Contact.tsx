export default function Contact() {
    return (
        <>
            <section className="contact-section p-10 bg-gray-100">
                <h2 className="text-3xl font-bold">Contact Us</h2>
                <p className="py-4">
                    We would love to hear from you! If you have any questions, feedback, or need assistance,
                    please reach out to us through any of the following methods:
                </p>
                <div className="contact-info">
                    <h3 className="text-xl font-semibold">Email</h3>
                    <p className="py-1">support@bookingapp.gmail.com</p>

                    <h3 className="text-xl font-semibold">Phone Number</h3>
                    <p className="py-1">+1 (234) 567-890</p>

                    <h3 className="text-xl font-semibold">Office Address</h3>
                    <p className="py-1">123 Booking Lane, Dublins, Ireland</p>

                    <h3 className="text-xl font-semibold">Follow Us</h3>
                    <p className="py-1">
                        Stay connected with us on social media:
                        <a href="#" className="text-blue-500"> Facebook</a>,
                        <a href="#" className="text-blue-500"> Twitter</a>,
                        <a href="#" className="text-blue-500"> Instagram</a>
                    </p>
                </div>

                <h3 className="text-xl font-semibold py-4">Find Us Here</h3>
                <div className="map-container">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d161451.81317908483!2d-6.41050969635206!3d53.324411630663676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48670e80ea27ac2f%3A0xa00c7a9973171a0!2sDublin%2C%20Ireland!5e1!3m2!1svi!2s!4v1729079572231!5m2!1svi!2s"
                        className="w-full h-full min-h-[450px]" loading="lazy"
                    >
                    </iframe>
                </div>
            </section>
        </>
    )
}