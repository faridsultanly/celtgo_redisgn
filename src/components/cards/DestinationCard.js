import React from 'react'
import destination from '../../images/destination.png'
import GraduateSvg from '../svg/GraduateSvg'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { getPathConvert, getTranslateLanguageNull } from '../../actions/getOtherFunctions'

function DestinationCard({img, title, quantity, flag, data}) {
  const langPrefix = useSelector(state => state.Data.langPrefix)
  const lang_id = useSelector(state => state.Data.lang_id)
  const language = useSelector(state => state.Data.language)
  
  return (
    <Link  to={`/${langPrefix}${"country"}/${getTranslateLanguageNull(lang_id, "path",data)?getTranslateLanguageNull(lang_id, "path",data): getPathConvert(data?.name_en)}`}  className='max-w-[419px] max-[950px]:max-w-full h-auto  block' style={{margin: '0px 16px', '@media (max-width: 950px)': {
          margin: '0px 8px',
        }, }}>
      <div className='h-[400px] max-[500px]:h-[250px] w-full bg-center bg-cover rounded-[12px_12px_0px_0px]' >
        <img className='w-full h-full rounded-[12px_12px_0px_0px]' src={img} />
      </div>
      <div className='h-[110px] rounded-[12px] bg-white bg-no-repeat flex flex-col gap-3 items-center py-[20px] relative' style={{marginTop: '-12px', backgroundImage: `url(${destination})`, backgroundPosition: 'right', padding: 12}}>
        <div className='flex items-center gap-3 '>
            <img src={flag} alt={`${title} flag`} className='w-[28px] h-[18px]' />
            <p className='font-[500] text-[24px]'>{title}</p>
        </div>
        <div className='flex items-center gap-1'>
            <GraduateSvg/>
            <p className='text-[18px] inter'>{quantity} {language?.universities}</p>
        </div>
      </div>
    </Link>
  )
}

export default DestinationCard
