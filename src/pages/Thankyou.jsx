import React from 'react';
import { useLocation } from 'react-router';
import Lottie from 'lottie-react';
import ThankYouGrapic from '../assets/animation/booking.json'
import Button from '../components/Ui/Button';
import { useNavigate } from 'react-router';


const ThankYou = () => {
    const location = useLocation();
    const booking = location.state?.bookingData;
    const navigate = useNavigate();
    const onHomeClick = () => {
        navigate('/');
    }

    return (
        <div className="max-w-container mx-auto px-5 py-5 md:py-10 lg:py-15 relative text-center">
            <Lottie
                animationData={ThankYouGrapic}
                loop
                autoplay
                style={{ height: 300 }}
            />
            <h1 className="text-xl lg:text-3xl font-bold text-primary mb-4">Thank You for Your Booking!</h1>
            <p className="mb-4">We’ve received your booking for <strong>{booking?.tour?.packageName}</strong>.</p>
            <p>Main Passenger: <strong>{booking?.mainPassenger?.fullName}</strong></p>
            <p>Email: <strong>{booking?.mainPassenger?.email}</strong></p>
            <p>Phone: <strong>{booking?.mainPassenger?.phone}</strong></p>
            <p>Date: <strong>{booking?.mainPassenger?.date}</strong></p>
            <Button className='mt-3' onClick={onHomeClick}>Back to Home</Button>
        </div>
    );
};

export default ThankYou;
