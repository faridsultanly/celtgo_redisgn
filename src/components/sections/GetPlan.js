import React from 'react'
import background from '../../images/background.png'
import man from '../../images/man.png'
import { useDispatch, useSelector } from 'react-redux'
import { changeStateValue } from '../../redux/MainReducer'

function GetPlan() {
    const dispatch = useDispatch();
    const language = useSelector(state=> state.Data.language)
  return (
    <section className='gradient w-full'>
        <div style={{backgroundImage: `url(${background})`, backgroundPosition: 'right', width: '100%'}} className=' bg-no-repeat max-[990px]:hidden'>
            <div className='w-[1320px] mx-auto flex justify-between items-center  max-[1360px]:w-full max-[1360px]:px-[20px]'>
                <div className='flex flex-col gap-[48px]'>
                    <p className='font-[500] text-[48px] text-white max-w-[445px]'>{language?.newPlTl}</p>
                    <p className='max-w-[536px] text-white text-[18px] font-[400] inter'>{language?.newPlSTl}</p>
                    <div>
                        <button  onClick={()=>dispatch(changeStateValue({name:'educationPlanModalData.position', value:true}))} className='bg-[#EE7100] rounded-[8px] text-white inter font-[500]' style={{paddingTop: 11, paddingBottom: 11, paddingRight: 32, paddingLeft: 32}} >
                         {language?.newGetFreePlanMy}
                        </button>
                    </div>
                </div>
                <div className='max-[1120px]:max-w-[460px]'>
                    <img src={man} alt="" />
                </div>
            </div>
        </div>
        <div className='hidden max-[990px]:block' style={{padding: '40px 0px'}}>
            <div className='container flex justify-center items-center w-full'>
                <div className='flex flex-col gap-[48px] max-[600px]:px-[20px] max-[600px]:gap-[20px]'>
                    <p className='font-[500] text-[48px] text-white max-w-[445px] max-[600px]:text-[30px]'>{language?.newPlTl}</p>
                    <p className='max-w-[536px] text-white text-[18px] font-[400] inter max-[600px]:text-[16px]'>{language?.newPlSTl}</p>
                    <div>
                        <button onClick={()=>dispatch(changeStateValue({name:'educationPlanModalData.position', value:true}))} className='bg-[#EE7100] rounded-[8px] text-white inter font-[500]' style={{paddingTop: 11, paddingBottom: 11, paddingRight: 32, paddingLeft: 32}} >
                            {language?.newGetFreePlanMy}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
 )
}

export default GetPlan