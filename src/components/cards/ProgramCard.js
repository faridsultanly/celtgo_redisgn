import React from 'react'
import program_texture from '../../images/program_texture.png'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { getPathConvert } from '../../actions/getOtherFunctions'
import GraduateSvg from '../svg/GraduateSvg'

function ProgramCard({img, title, quantity, data}) {
  const langPrefix = useSelector(state=> state.Data.langPrefix)
  const language = useSelector(state=> state.Data.language)
  return (
    <Link  to={`/${langPrefix}subjects/${getPathConvert(data?.title_en)}`} style={{ margin : '0px 16px'}} className='block bg-cover relative bg-center  min-w-[380px] max-[650px]:max-w-full h-[480px] max-[500px]:min-w-[300px]'>
      <img src={img} className='w-full h-full' />
      <div style={{  padding: 16}} className='flex items-end absolute w-full h-full top-0 left-0'>
      <div className='flex flex-col gap-3 items-center w-full rounded-[8px] bg-no-repeat ' style={{ backdropFilter: 'blur(40px)', backgroundImage: `url(${program_texture})`, backgroundPosition: 'right', padding: 20, backgroundColor: 'rgba(11, 23, 63, 0.3)' }}>
        <p className='text-white text-[24px] font-[500]'>{title}</p>
        <div className='flex items-center gap-1'>
          <GraduateSvg/>
          <p className='text-white text-[18px] font-[400]'>{quantity} {language?.universities}</p>
        </div>
      </div>
      </div>
    </Link>
  )
}

export default ProgramCard
