import React, { useEffect, useRef } from 'react';
import gratuations_1 from '../../images/graduations_texture_1.png';
import gratuations_2 from '../../images/graduations_texture_2.png';

import BookSvg from '../svg/BookSvg';

import LocationSvg23 from '../svg/LocationSvg23';
import ArrowsSvg from '../svg/ArrowsSvg';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useDispatch, useSelector } from 'react-redux';
import { getAccStudent } from '../../actions/PublicActions';
import GraduateSvg from '../svg/GraduateSvg';

function NewStSection() {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 1500,
    responsive: [
      {
        breakpoint: 950,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 801,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 451, // Стилі для екранів ширших за 450px
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 450, // Стилі для екранів 450px і менше
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const goToNextSlide = () => {
    if (sliderRef.current) {
      sliderRef.current.slickNext();
    }
  };
  const dispatch = useDispatch();
  const acceptedStudents = useSelector((state)=> state.Data.acceptedStudents)
  useEffect(()=>{
    dispatch(getAccStudent(0.5))
  },[])
  const language = useSelector(state=> state.Data.language)
  return (
    <section
      className="w-full bg-no-repeat"
      style={{ backgroundImage: `url(${gratuations_2})`, backgroundPosition: 'right top', marginBlock: 20 }}
    >
      <div
        style={{
          backgroundImage: `url(${gratuations_1})`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'left bottom',
        }}
        className="w-full h-full bg-no-repeat"
      >
        <div className="w-full">
            <div style={{paddingTop: 52, paddingBottom: 32}} className='w-full'>
                <p className='text-[#0B173F] text-[48px] font-[500] text-center'>{language?.newMepOurSt}</p>
            </div>
          <div className="w-[1320px] mx-auto pb-[100px] max-[1360px]:w-full max-[1360px]:px-[20px]">
            <Slider {...settings} ref={sliderRef}>
                {
                    acceptedStudents?.map((item, i)=>{
                        return(
                            <div key={i} className="">
                                <div className='flex gap-[80px] max-[1200px]:gap-[40px] justify-between items-center max-[800px]:flex-col max-[800px]:items-stretch max-[450px]:flex-col'> {/* Додали max-[450px]:flex-col */}
                                <div className='max-[800px]:hidden'>
                                    <img src={item?.inst_image?.image_full_url} alt="" className='max-w-[540px] h-auto max-[1100px]:max-w-[440px] rounded-[16px]' />
                                </div>
                                <div className="flex items-end gap-[80px] max-[990px]:gap-[40px] max-[900px]:gap-[20px] max-[800px]:justify-between max-[800px]:w-full max-[450px]:flex-col max-[450px]:items-stretch"> {/* Додали max-[450px]:flex-col та max-[450px]:items-stretch */}
                                    <div className="max-w-[561px] flex flex-col gap-[60px] max-[1100px]:gap-[30px] max-[800px]:max-w-full">
                                    <img className="w-[120px] h-[120px] rounded-[8px]" src={item?.user_image} alt="" />
                                    <div className="flex flex-col gap-4">
                                        <h4 className="font-[700] text-[32px] text-[#EE7100]">{item?.first_name} {item?.last_name?.substring(0,1)}</h4>
                                        <div className="flex gap-2 items-center">
                                        <GraduateSvg />
                                        <p className="text-[24px] font-[700]">{item?.inst_name}</p>
                                        </div>
                                        <div className="flex gap-2 items-center">
                                        <BookSvg />
                                        <p className="text-[18px] font-[400] inter">
                                            {item?.program_name}
                                        </p>
                                        </div>
                                        <div className="flex gap-2 items-center">
                                        <LocationSvg23 />
                                        <p className="text-[18px] font-[400] inter">
                                           {item?.country_name} {item?.company_name}
                                        </p>
                                        </div>
                                    </div>
                                    </div>
                                    <button onClick={goToNextSlide} className="max-[450px]:self-end">
                                    <ArrowsSvg />
                                    </button>
                                </div>
                                </div>
                            </div>
                        )
                    })
                }
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewStSection; 
 
