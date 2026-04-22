import React, { useEffect } from 'react'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { useDispatch, useSelector } from 'react-redux';
import { getPublicCountries } from '../../actions/PublicActions';
import { getTranslateLanguage } from '../../actions/getOtherFunctions';
import DestinationCard from '../cards/DestinationCard';
import ViewAllBtn from '../buttons/ViewAllBtn';
function PopularStudyDestinationSection() {
  const settings = {
    dots: true,
    infinite: true,
    arrows: false,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    responsive: [
        {
            breakpoint: 950,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                infinite: true,
                dots: true
            }
        },
        {
            breakpoint: 600,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
            }
        }
    ]
};
const dispatch = useDispatch();
const publicCountries = useSelector((state)=> state.Data.publicCountries);
const lang_id = useSelector((state)=> state.Data.lang_id);
const langPrefix = useSelector((state)=> state.Data.langPrefix);

useEffect(()=>{
  dispatch(getPublicCountries(0.5, "true", ))
}, [])
const language = useSelector(state=> state.Data.language)
  return (
    <section className='bg-[#f3f5f9]  pb-[50px]'>
        <div style={{paddingTop: 52, paddingBottom: 32}} className='w-full'>
            <p className='text-[#0B173F] text-[48px] font-[500] text-center'>{language?.newPopStDest}</p>
        </div>
        <div className='w-[1320px] mx-auto  max-[1360px]:w-full max-[1360px]:px-[20px]'>
        <Slider  {...settings}>
          {publicCountries.map((dest, index) => (
            <div key={index} >
              <DestinationCard
                img={dest?.image_full_url}
                flag={dest.flag_full_url}
                title={getTranslateLanguage(lang_id, "name", dest)}
                quantity={dest.university_count}
                data={dest}
              />
            </div>
          ))}
        </Slider>
      
        </div>
        <div className='mt-[100px]'>
       <ViewAllBtn to={`/${langPrefix}countries`} />
       </div>
    </section>
  )
}

export default PopularStudyDestinationSection
