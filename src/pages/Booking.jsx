import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router';
import SubBanner from '../components/Ui/SubBanner';
import Button from '../components/Ui/Button';
import Heading from '../components/Ui/Heading';

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const tour = location.state?.tour;

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      date: '',
      passengers: [{ name: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'passengers',
  });

  const onSubmit = (data) => {
    const bookingData = {
      tour,
      mainPassenger: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        date: data.date,
      },
      otherPassengers: data.passengers.map((p) => p.name).filter((n) => n.trim() !== ''),
    };

    console.log('Booking Data:', bookingData);
    navigate('/thankyou', { state: { bookingData } });
  };

  return (
    <>
      <SubBanner title={tour?.destination} />
      <div className="max-w-container mx-auto px-5 py-5 md:py-10 lg:py-15 relative">
        <div className="grid grid-cols-1 md:grid-cols-[57%_40%] lg:grid-cols-[67%_30%] justify-between gap-4 lg:gap-4">
          <div className="order-2 md:order-1">
            <div className="text-xl lg:text-3xl mb-4 xl:mb-10">
              Package Name: <span className="font-bold">{tour?.packageName}</span>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block font-medium text-gray-600 mb-1">Full Name</label>
                <input
                  {...register('fullName', { required: 'Full name is required' })}
                  className="w-full border px-3 py-2 rounded-lg border-gray-400 h-[45px]"
                />
                {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName.message}</p>}
              </div>

              <div>
                <label className="block font-medium text-gray-600 mb-1">Email</label>
                <input
                  type="email"
                  {...register('email', { required: 'Email is required' })}
                  className="w-full border px-3 py-2 rounded-lg border-gray-400 h-[45px]"
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block font-medium text-gray-600 mb-1">Phone</label>
                <input
                  type="tel"
                  {...register('phone', { required: 'Phone is required' })}
                  className="w-full border px-3 py-2 rounded-lg border-gray-400 h-[45px]"
                />
                {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="block font-medium text-gray-600 mb-1">Preferred Date</label>
                <input
                  type="date"
                  {...register('date', { required: 'Date is required' })}
                  className="w-full border px-3 py-2 rounded-lg border-gray-400 h-[45px]"
                />
                {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}
              </div>

              <div className="space-y-3">
                <label className="block font-medium text-gray-600 mb-1">Other Passengers</label>
                {fields.map((field, index) => (
                  <div key={field.id} className="flex gap-2">
                    <input
                      {...register(`passengers.${index}.name`, {
                        
                      })}
                      placeholder={`Passenger ${index + 1} Name`}
                      className="flex-1 border px-3 py-2 rounded-lg border-gray-400 h-[45px]"
                    />
                    {fields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        className="text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => append({ name: '' })}
                  className="text-secondary hover:text-primary transition-colors duration-200 ease-in-out mt-2 cursor-pointer"
                >
                  + Add Person
                </button>
              </div>

              <div className="flex justify-end">
                <Button type="submit">Submit Booking</Button>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="order-1 md:order-2">
            <div className="border-gray-200 border p-3 rounded-lg mb-5 xl:mb-10">
              <Heading level={3} className="font-bold mb-4">Price</Heading>
              <span className="text-5xl font-lora font-bold text-secondary py-4 md:py-8">
                {tour.price}
                <sub className="text-sm text-gray-700 font-normal -top-0 pl-2">/ Person</sub>
              </span>
            </div>

            <div className="border-gray-200 border p-3 rounded-lg mb-5 xl:mb-10">
              <Heading level={3} className="font-bold mb-4">Duration</Heading>
              <p>{tour.duration}</p>
            </div>

            <div className="border-gray-200 border p-3 rounded-lg mb-5 xl:mb-10">
              <Heading level={3} className="font-bold mb-4">Itinerary</Heading>
              {tour.itinerary.map((item) => (
                <div key={item.day} className="relative mb-4 pl-14">
                  <div className="h-10 w-10 font-bold text-xl bg-primary text-white font-lora rounded-full absolute left-0 top-0 flex justify-center items-center">
                    {item.day}
                  </div>
                  <Heading level={5} className="mb-1">{item.title}</Heading>
                  <p>{item.activity}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Booking;
