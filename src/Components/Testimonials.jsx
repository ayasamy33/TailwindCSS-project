import { useRef } from "react";

// Import images
import { user1, user2, user3, user4, user5 } from "../assets";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";

// import required modules
import { Autoplay } from "swiper/modules";

const Testimonials = () => {
  const progressCircle = useRef(null);
  const progressContent = useRef(null);
  const onAutoplayTimeLeft = (s, time, progress) => {
    progressCircle.current.style.setProperty("--progress", 1 - progress);
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  };
  return (
    <div className="bg-[#252525] text-white py-10">

      <div className="flex flex-col items-center gap-3 mb-10">
        <h1 className="font-bold text-3xl text-white ">Testimonials</h1>
        <div className="bg-orange-400 w-[100px] h-[2px]"></div>
      </div>

      <div className="container mx-auto">
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay]}
          onAutoplayTimeLeft={onAutoplayTimeLeft}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="flex flex-col items-center gap-4">
              <img src={user1} className="w-20 h-20 rounded-full" alt="user1" />
              <p className="text-lg">Amazing service and top-notch coffee!</p>
              <h3 className="font-bold">- John Doe</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="flex flex-col items-center gap-4">
              <img src={user2} className="w-20 h-20 rounded-full" alt="user2" />
              <p className="text-lg">A perfect start to my day, every day.</p>
              <h3 className="font-bold">- Jane Smith</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="flex flex-col items-center gap-4">
              <img src={user3} className="w-20 h-20 rounded-full" alt="user3" />
              <p className="text-lg">Best coffee shop in town!</p>
              <h3 className="font-bold">- Emily Brown</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="flex flex-col items-center gap-4">
              <img src={user4} className="w-20 h-20 rounded-full" alt="user4" />
              <p className="text-lg">Friendly staff and great ambiance.</p>
              <h3 className="font-bold">- Michael Green</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="flex flex-col items-center gap-4">
              <img src={user5} className="w-20 h-20 rounded-full" alt="user5" />
              <p className="text-lg">Love their specialty drinks!</p>
              <h3 className="font-bold">- John Doe</h3>
            </div>
          </SwiperSlide>

          <div className="autoplay-progress" slot="container-end">
            <svg className="rounded-full" viewBox="0 0 48 48" ref={progressCircle}>
              <circle cx="24" cy="24" r="24"></circle>
            </svg>
            <span className=" text-white font-bold" ref={progressContent}></span>
          </div>
          
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonials;
