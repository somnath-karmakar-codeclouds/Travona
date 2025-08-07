import { useParams, useLocation } from 'react-router';
import { useNavigate } from 'react-router';
import SubBanner from '../components/Ui/SubBanner';
import Heading from '../components/Ui/Heading';
import Button from '../components/Ui/Button';
import PopularPackage from '../components/Home/PopularPackage';



const TourDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const tour = location.state?.tour;

  return (
    <>
      <SubBanner title={tour?.destination} />
      <div className="max-w-container mx-auto px-5 py-5 md:py-10 lg:py-15 relative">
        <div className='grid grid-cols-1 md:grid-cols-[57%_40%] lg:grid-cols-[67%_30%] justify-between gap-4 lg:gap-0'>
          <div>
            <div className='flex justify-between items-start gap-2 lg:gap-5 mb-4'>
              <Heading level={2} className='font-bold mb-1'>{tour.packageName} of {tour.destination}</Heading>
              <div className='border border-primary rounded-lg w-[90px] min-w-[80px]'>
                <div className='h-16 font-semibold text-4xl font-lora flex justify-center items-center'>{tour.itinerary[tour.itinerary.length - 1].day}</div>
                <div className='bg-primary text-white text-center py-2'>Days</div>
              </div>
            </div>
            <img src={tour.images && tour.images[0] ? tour.images[0] : ''} alt={tour.destination} className='rounded-lg w-full mb-5 xl:mb-10' />
            <Heading level={2} className='font-bold mb-4'>Overview</Heading>
            <p className='mb-2 text-sm md:text-base'>{tour.description}</p>
            <p className='mb-2 text-sm md:text-base'>{tour.shortDescription}</p>
            <p className='mb-5 xl:mb-10'>{tour.longDescription}</p>
            <Heading level={2} className='font-bold mb-4'>Iternary</Heading>
            {tour.itinerary.map((item) => (
              <div className='relative mb-4 pl-14'>
                <div className='h-10 w-10 font-bold text-xl bg-primary text-white font-lora rounded-full absolute left-0 top-0 flex justify-center items-center' key={item.day}>{item.day}</div>
                <Heading level={5} className='mb-1'>{item.title}</Heading>
                <p>{item.activity}</p>
              </div>
            ))}
            <Heading level={2} className='font-bold mb-4 mt-5 xl:mt-10'>The Cost Includes</Heading>
            <ul className='list-disc pl-5 space-y-2'>
              <li>Pick-up or Drop-off service from and to Airport(in our own vehicle)</li>
              <li>Transportation to and from!!</li>
              <li>Food all along the trip(Breakfast, Lunch, Dinner and a cup of coffee or tea) and accommodations during the trip in hotels with family environment</li>
              <li>Transportation, food, accommodation and insurance of Guide during the trip</li>
              <li>Down jacket, all-season sleeping bag, duffel bag and trekking map(in case if you don’t have your own. Down jacket, sleeping bag and duffel bag must be returned after completion of the trip)</li>
              <li>First Aid Medical Kit(Your guide will carry the Medical Kit but we also advise to bring yourself for your own use, as far as possible)</li>
              <li>All the required permits and paperwork</li>
            </ul>
            <Heading level={2} className='font-bold mb-4 mt-5 xl:mt-10'>The Cost Excludes</Heading>
            <ul className='list-disc pl-5 space-y-2'>
              <li>International Airfare</li>
              <li>Visa Charges</li>
              <li>Hotel Expenses(In Kathmandu, some packages do include hotel expenses)</li>
              <li>Your travel and medical insurance</li>
              <li>Personal Expenses such as shopping, bar bills, hot shower, telephone, laundry, titbits etc</li>
              <li>Food and accommodations in Kathmandu</li>
              <li>Services not mentioned or not promised by the agent/agency</li>
              <li>Emergency expenses such as expenses on chartered helicopter.</li>
            </ul>
          </div>
          <div className='flex flex-col-reverse md:flex-col'>
            <div className='bg-gray-50 border border-gray-200 p-3 rounded-lg flex flex-col items-center mb-5 xl:mb-10 shadow-lg'>
              <span className='text-5xl font-lora font-bold text-secondary py-4 md:py-8'>{tour.price}<sub className='text-sm text-gray-700 font-normal -top-0 pl-2'>/ Person</sub></span>
              <Button className='w-full !rounded-full mb-2' onClick={() => navigate('/book', { state: { tour } })}>Book Now</Button>
              <span className='text-center text-xs'>Need help with booking? <span className='text-primary cursor-pointer'>Send Us A Message</span></span>
            </div>
            <div className='border border-gray-200 rounded-lg py-4 px-4 lg:px-8 lg:p-6'>
              <div className='relative mb-4 lg:mb-6 pl-16'>
                <div className='absolute left-0 top-0 text-gray-600'>
                  <svg className="w-8 h-8 mt-1" fill="currentColor" data-prefix="fas" data-icon="hotel" xmlns="http://www.w3.org/2000/svg" class="svg-inline--fa" viewBox="0 0 512 512" height="24" width="24"><path d="M0 32C0 14.3 14.3 0 32 0L480 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 384c17.7 0 32 14.3 32 32s-14.3 32-32 32l-176 0 0-48c0-26.5-21.5-48-48-48s-48 21.5-48 48l0 48L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32L32 64C14.3 64 0 49.7 0 32zm96 80l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zM240 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zm112 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zM112 192c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zm112 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM328 384c13.3 0 24.3-10.9 21-23.8c-10.6-41.5-48.2-72.2-93-72.2s-82.5 30.7-93 72.2c-3.3 12.8 7.8 23.8 21 23.8l144 0z"></path></svg>
                </div>
                <p className='text-gray-600 text-sm mb-1'>Accomodation</p>
                <p className='text-dark font-semibold'>4 Stars Hotels</p>
              </div>
              <div className='relative mb-4 lg:mb-6 pl-16'>
                <div className='absolute left-0 top-0 text-gray-600'>
                  <svg className="w-8 h-8 mt-1" fill="currentColor" data-prefix="fas" data-icon="bus" xmlns="http://www.w3.org/2000/svg" class="svg-inline--fa" viewBox="0 0 576 512" height="24" width="24"><path d="M288 0C422.4 0 512 35.2 512 80l0 16 0 32c17.7 0 32 14.3 32 32l0 64c0 17.7-14.3 32-32 32l0 160c0 17.7-14.3 32-32 32l0 32c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-32-192 0 0 32c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-32c-17.7 0-32-14.3-32-32l0-160c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32c0 0 0 0 0 0l0-32s0 0 0 0l0-16C64 35.2 153.6 0 288 0zM128 160l0 96c0 17.7 14.3 32 32 32l112 0 0-160-112 0c-17.7 0-32 14.3-32 32zM304 288l112 0c17.7 0 32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-112 0 0 160zM144 400a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm288 0a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM384 80c0-8.8-7.2-16-16-16L208 64c-8.8 0-16 7.2-16 16s7.2 16 16 16l160 0c8.8 0 16-7.2 16-16z"></path></svg>
                </div>
                <p className='text-gray-600 text-sm mb-1'>Transportation</p>
                <p className='text-dark font-semibold'>Bus, Airlines</p>
              </div>
              <div className='relative mb-4 lg:mb-6 pl-16'>
                <div className='absolute left-0 top-0 text-gray-600'>
                  <svg className="w-8 h-8 mt-1" fill="currentColor" data-prefix="fas" data-icon="sun-plant-wilt" xmlns="http://www.w3.org/2000/svg" class="svg-inline--fa" viewBox="0 0 640 512" height="24" width="24"><path d="M160 0c-6.3 0-12 3.7-14.6 9.5L120.6 64.9 63.9 43.2c-5.9-2.3-12.6-.8-17 3.6s-5.9 11.1-3.6 17l21.7 56.7L9.5 145.4C3.7 148 0 153.7 0 160s3.7 12 9.5 14.6l55.4 24.8L43.2 256.1c-2.3 5.9-.8 12.6 3.6 17s11.1 5.9 17 3.6l56.7-21.7 24.8 55.4c2.6 5.8 8.3 9.5 14.6 9.5s12-3.7 14.6-9.5l24.8-55.4 56.7 21.7c5.9 2.3 12.6 .8 17-3.6s5.9-11.1 3.6-17l-21.7-56.7 55.4-24.8c5.8-2.6 9.5-8.3 9.5-14.6s-3.7-12-9.5-14.6l-55.4-24.8 21.7-56.7c2.3-5.9 .8-12.6-3.6-17s-11.1-5.9-17-3.6L199.4 64.9 174.6 9.5C172 3.7 166.3 0 160 0zm0 96a64 64 0 1 1 0 128 64 64 0 1 1 0-128zm32 64a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm312 16c0-17.7 14.3-32 32-32s32 14.3 32 32l0 53.4c-14.8 7.7-24 23.1-24 44.6c0 16.8 16 44 37.4 67.2c5.8 6.2 15.5 6.2 21.2 0C624 318 640 290.7 640 274c0-21.5-9.2-37-24-44.6l0-53.4c0-44.2-35.8-80-80-80s-80 35.8-80 80l0 22.7c-9.8-4.3-20.6-6.7-32-6.7c-44.2 0-80 35.8-80 80l0 21.4c-14.8 7.7-24 23.1-24 44.6c0 16.8 16 44 37.4 67.2c5.8 6.2 15.5 6.2 21.2 0C400 382 416 354.7 416 338c0-21.5-9.2-37-24-44.6l0-21.4c0-17.7 14.3-32 32-32s32 14.3 32 32l0 8 0 168L32 448c-17.7 0-32 14.3-32 32s14.3 32 32 32l576 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-104 0 0-168 0-8 0-96z	"></path></svg>
                </div>
                <p className='text-gray-600 text-sm mb-1'>Departure City</p>
                <p className='text-dark font-semibold'>{tour.destination}</p>
              </div>
              <div className='relative mb-4 lg:mb-6 pl-16'>
                <div className='absolute left-0 top-0 text-gray-600'>
                  <svg className="w-8 h-8 mt-1" fill="currentColor" data-prefix="fas" data-icon="mountain" xmlns="http://www.w3.org/2000/svg" class="svg-inline--fa" viewBox="0 0 640 512" height="24" width="24"><path d="M256 32c12.5 0 24.1 6.4 30.8 17L503.4 394.4c5.6 8.9 8.6 19.2 8.6 29.7c0 30.9-25 55.9-55.9 55.9L55.9 480C25 480 0 455 0 424.1c0-10.5 3-20.8 8.6-29.7L225.2 49c6.6-10.6 18.3-17 30.8-17zm65 192L256 120.4 176.9 246.5l18.3 24.4c6.4 8.5 19.2 8.5 25.6 0l25.6-34.1c6-8.1 15.5-12.8 25.6-12.8l49 0z"></path></svg>
                </div>
                <p className='text-gray-600 text-sm mb-1'>Maximum Altitude</p>
                <p className='text-dark font-semibold'>5,416 metres</p>
              </div>
              <div className='relative mb-4 lg:mb-6 pl-16'>
                <div className='absolute left-0 top-0 text-gray-600'>
                  <svg className="w-8 h-8 mt-1" fill="currentColor" data-prefix="fas" data-icon="cloud-sun" xmlns="http://www.w3.org/2000/svg" class="svg-inline--fa" viewBox="0 0 640 512" height="24" width="24"><path d="M294.2 1.2c5.1 2.1 8.7 6.7 9.6 12.1l14.1 84.7 84.7 14.1c5.4 .9 10 4.5 12.1 9.6s1.5 10.9-1.6 15.4l-38.5 55c-2.2-.1-4.4-.2-6.7-.2c-23.3 0-45.1 6.2-64 17.1l0-1.1c0-53-43-96-96-96s-96 43-96 96s43 96 96 96c8.1 0 15.9-1 23.4-2.9c-36.6 18.1-63.3 53.1-69.8 94.9l-24.4 17c-4.5 3.2-10.3 3.8-15.4 1.6s-8.7-6.7-9.6-12.1L98.1 317.9 13.4 303.8c-5.4-.9-10-4.5-12.1-9.6s-1.5-10.9 1.6-15.4L52.5 208 2.9 137.2c-3.2-4.5-3.8-10.3-1.6-15.4s6.7-8.7 12.1-9.6L98.1 98.1l14.1-84.7c.9-5.4 4.5-10 9.6-12.1s10.9-1.5 15.4 1.6L208 52.5 278.8 2.9c4.5-3.2 10.3-3.8 15.4-1.6zM144 208a64 64 0 1 1 128 0 64 64 0 1 1 -128 0zM639.9 431.9c0 44.2-35.8 80-80 80l-271.9 0c-53 0-96-43-96-96c0-47.6 34.6-87 80-94.6l0-1.3c0-53 43-96 96-96c34.9 0 65.4 18.6 82.2 46.4c13-9.1 28.8-14.4 45.8-14.4c44.2 0 80 35.8 80 80c0 5.9-.6 11.7-1.9 17.2c37.4 6.7 65.8 39.4 65.8 78.7z"></path></svg>
                </div>
                <p className='text-gray-600 text-sm mb-1'>Best Season</p>
                <p className='text-dark font-semibold'>Feb, Mar, Apr & May</p>
              </div>
              <div className='relative mb-4 lg:mb-6 pl-16'>
                <div className='absolute left-0 top-0 text-gray-600'>
                  <svg className="w-8 h-8 mt-1" fill="currentColor" data-prefix="fas" data-icon="bowl-food" xmlns="http://www.w3.org/2000/svg" class="svg-inline--fa" viewBox="0 0 640 512" height="24" width="24"><path d="M0 192c0-35.3 28.7-64 64-64c.5 0 1.1 0 1.6 0C73 91.5 105.3 64 144 64c15 0 29 4.1 40.9 11.2C198.2 49.6 225.1 32 256 32s57.8 17.6 71.1 43.2C339 68.1 353 64 368 64c38.7 0 71 27.5 78.4 64c.5 0 1.1 0 1.6 0c35.3 0 64 28.7 64 64c0 11.7-3.1 22.6-8.6 32L8.6 224C3.1 214.6 0 203.7 0 192zm0 91.4C0 268.3 12.3 256 27.4 256l457.1 0c15.1 0 27.4 12.3 27.4 27.4c0 70.5-44.4 130.7-106.7 154.1L403.5 452c-2 16-15.6 28-31.8 28l-231.5 0c-16.1 0-29.8-12-31.8-28l-1.8-14.4C44.4 414.1 0 353.9 0 283.4z"></path></svg>
                </div>
                <p className='text-gray-600 text-sm mb-1'>Meals</p>
                <p className='text-dark font-semibold'>All meals during the trip</p>
              </div>
              <div className='relative mb-4 lg:mb-6 pl-16'>
                <div className='absolute left-0 top-0 text-gray-600'>
                  <svg className="w-8 h-8 mt-1" fill="currentColor" data-prefix="fas" data-icon="language" xmlns="http://www.w3.org/2000/svg" class="svg-inline--fa" viewBox="0 0 448 512" height="24" width="24"><path d="M0 128C0 92.7 28.7 64 64 64l192 0 48 0 16 0 256 0c35.3 0 64 28.7 64 64l0 256c0 35.3-28.7 64-64 64l-256 0-16 0-48 0L64 448c-35.3 0-64-28.7-64-64L0 128zm320 0l0 256 256 0 0-256-256 0zM178.3 175.9c-3.2-7.2-10.4-11.9-18.3-11.9s-15.1 4.7-18.3 11.9l-64 144c-4.5 10.1 .1 21.9 10.2 26.4s21.9-.1 26.4-10.2l8.9-20.1 73.6 0 8.9 20.1c4.5 10.1 16.3 14.6 26.4 10.2s14.6-16.3 10.2-26.4l-64-144zM160 233.2L179 276l-38 0 19-42.8zM448 164c11 0 20 9 20 20l0 4 44 0 16 0c11 0 20 9 20 20s-9 20-20 20l-2 0-1.6 4.5c-8.9 24.4-22.4 46.6-39.6 65.4c.9 .6 1.8 1.1 2.7 1.6l18.9 11.3c9.5 5.7 12.5 18 6.9 27.4s-18 12.5-27.4 6.9l-18.9-11.3c-4.5-2.7-8.8-5.5-13.1-8.5c-10.6 7.5-21.9 14-34 19.4l-3.6 1.6c-10.1 4.5-21.9-.1-26.4-10.2s.1-21.9 10.2-26.4l3.6-1.6c6.4-2.9 12.6-6.1 18.5-9.8l-12.2-12.2c-7.8-7.8-7.8-20.5 0-28.3s20.5-7.8 28.3 0l14.6 14.6 .5 .5c12.4-13.1 22.5-28.3 29.8-45L448 228l-72 0c-11 0-20-9-20-20s9-20 20-20l52 0 0-4c0-11 9-20 20-20z"></path></svg>
                </div>
                <p className='text-gray-600 text-sm mb-1'>Language</p>
                <p className='text-dark font-semibold'>English, Spanish, French, Chinese</p>
              </div>
              <div className='relative pl-16'>
                <div className='absolute left-0 top-0 text-gray-600'>
                  <svg className="w-8 h-8 mt-1" fill="currentColor" data-prefix="fas" data-icon="person-hiking" xmlns="http://www.w3.org/2000/svg" class="svg-inline--fa" viewBox="0 0 384 512" height="24" width="24"><path d="M192 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm51.3 182.7L224.2 307l49.7 49.7c9 9 14.1 21.2 14.1 33.9l0 89.4c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-82.7-73.9-73.9c-15.8-15.8-22.2-38.6-16.9-60.3l20.4-84c8.3-34.1 42.7-54.9 76.7-46.4c19 4.8 35.6 16.4 46.4 32.7L305.1 208l30.9 0 0-24c0-13.3 10.7-24 24-24s24 10.7 24 24l0 55.8c0 .1 0 .2 0 .2s0 .2 0 .2L384 488c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-216-39.4 0c-16 0-31-8-39.9-21.4l-13.3-20zM81.1 471.9L117.3 334c3 4.2 6.4 8.2 10.1 11.9l41.9 41.9L142.9 488.1c-4.5 17.1-22 27.3-39.1 22.8s-27.3-22-22.8-39.1zm55.5-346L101.4 266.5c-3 12.1-14.9 19.9-27.2 17.9l-47.9-8c-14-2.3-22.9-16.3-19.2-30L31.9 155c9.5-34.8 41.1-59 77.2-59l4.2 0c15.6 0 27.1 14.7 23.3 29.8z"></path></svg>
                </div>
                <p className='text-gray-600 text-sm mb-1'>Tour Availability</p>
                <p className='text-dark font-semibold'>Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <PopularPackage />
    </>
  );
};

export default TourDetails;
