import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getPublicSections } from '../../actions/PublicActions';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import ViewAllBtn from '../buttons/ViewAllBtn';
import ProgramCard from '../cards/ProgramCard';
function StudyProgramsSection() {
    const settings = {
        dots: true,
        infinite: true,
        arrows: false,
        speed: 2000, 
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 1500,
        centerMode: true,
        centerPadding: '40px', 
        responsive: [
           {
            breakpoint: 2280,
            settings: {
              slidesToShow: 4,
              slidesToScroll: 1,
              infinite: true,
              centerMode: true,
              centerPadding: '20px',
            },
          },
          {
            breakpoint: 1780,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 1,
              infinite: true,
              centerMode: true,
              centerPadding: '20px',
            },
          },
          {
            breakpoint: 1200,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1,
              infinite: true,
              centerMode: true,
              centerPadding: '20px',
            },
          },
          {
            breakpoint: 850,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              centerMode: true,
              centerPadding: '40px',
            },
          },
         
        ],
      };
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(getPublicSections(0.5))
    },[]);
    const publicSections = useSelector((state) => state.Data.publicSections);
    const langPrefix = useSelector((state) => state.Data.langPrefix);
   const language = useSelector(state=> state.Data.language)
  return (
    <section className='bg-white pb-[50px]'>
        <div style={{paddingTop: 52, paddingBottom: 32}} className='w-full'>
            <p className='text-[#0B173F] text-[48px] font-[500] text-center'>{language?.newPopStPr}</p>
        </div>
        <div className=''>
        <Slider {...settings}>
        {publicSections.map((item, index) => (
          <div key={index}>
            <ProgramCard
              title={item.title}
              img={item.image_full_url}
              quantity={item.universities_count}
              data={item}
            />
          </div>
        ))}
      </Slider>
        </div>
        <div className='mt-[100px]'>
          <ViewAllBtn to={`/${langPrefix}subjects`} />
        </div>
    </section>
  )
}

export default StudyProgramsSection
