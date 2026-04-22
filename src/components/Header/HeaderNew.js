import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, NavLink } from 'react-router-dom'
import logo from "../../images/logo/celtLogo6.png"
import ChangeLangBtn from './ChangeLangBtn';
import MenuSvg from '../../components/svg/MenuSvg';
import { resetStateValue } from '../../redux/MainReducer';
import UserInfoNav from './UserInfoNav';
function HeaderNew() {
    const langPrefix = useSelector(state=>state.Data.langPrefix);
    const language = useSelector(state=>state.Data.language);
    const user = useSelector(state=>state.Data.user);
    const [headerBg, setHeaderBg] = useState(false);
    const dispatch = useDispatch()
    useEffect(()=>{
        // window.addEventListener("scroll", (e)=>{
        //     if(window.scrollY >130){
        //         if(!headerBg){
        //             setHeaderBg(true);
        //         }
        //     }else{
        //         if(headerBg){
        //              setHeaderBg(false)
        //         }
        //     }
        // })
    },[])
    const closeNav=()=>{
        window.scrollTo(0,0)
        if(window.innerWidth <= 950){
            const nav = document.querySelector("#publicNavBtn");
            if(nav){
                nav.checked = false
            }
        }   
    }
    const resetRandevu=()=>{
        dispatch(resetStateValue({name:"bookingUserInfo"}))
        dispatch(resetStateValue({name:"bookingLastModal"}))
        closeNav()
    }
  return (
    <header style={{backgroundColor: "white"}} className='h-[88px] flex items-center justify-center w-full fixed top-0 left-0 z-[990]'>
        <div className='w-[1320px] flex max-[1360px]:w-full max-[1360px]:px-[20px] '>
        <input type='checkbox' className='hidden' id="publicNavBtn" />
            <div onClick={()=>closeNav()} className='empt_nav_right'>

            </div>
            <Link onClick={()=>closeNav()} className='min-[950px]:hidden max-[600px]:ml-auto max-[600px]:mr-auto  ' to={`/${langPrefix}`}>
                <img src={logo} className='w-[134px] h-[40px]' alt="Logo" />
            </Link>
           <div className='flex items-center gap-[80px] nav_cont flex justify-between items-center  w-full max-[950px]:justify-start '>
                <Link onClick={()=>closeNav()} to={`/${langPrefix}`}>
                    <img src={logo} className='w-[134px] h-[40px]' alt="Logo" />
                </Link>
              
                <nav className='public_nav'>
                    <ul className='flex items-center gap-[36px] max-[980px]:gap-[20px] max-[1100px]:items-start max-[1100px]:ml-[10px]'>
                        <li>
                            <NavLink onClick={()=>closeNav()} className='text-[16px] text-[#4A4C56] font-regular inter' to={`/${langPrefix}countries`}>{language?.nav_1} </NavLink>
                        </li>
                        <li>
                            <NavLink onClick={()=>resetRandevu()} className='text-[16px] text-[#4A4C56] font-regular inter' to={`/${langPrefix}booking`}>{language?.nav_2}</NavLink>
                        </li>
                        <li>
                            <NavLink onClick={()=>closeNav()}  className='text-[16px] text-[#4A4C56] font-regular inter' to={`/${langPrefix}accepted-students`}>{language?.nav_3}</NavLink>
                        </li>
                        <li>
                            <NavLink  onClick={()=>closeNav()} className='text-[16px] text-[#4A4C56] font-regular inter' to={`/${langPrefix}subjects`}>{language?.section_title5}</NavLink>
                        </li>
                        <li>
                            <NavLink onClick={()=>closeNav()}  className='text-[16px] text-[#4A4C56] font-regular inter' to={`/${langPrefix}contact`}>{language?.nav_5}</NavLink>
                        </li>
                    </ul>
                </nav>
                {/* <ChangeLangBtn /> */}
                <UserInfoNav closeNav={closeNav} />
               
           </div>

             <label htmlFor='publicNavBtn' className='min-[950px]:hidden absolute right-[20px]'>
                <MenuSvg />
            </label>
        </div>
    </header>
  )
}

export default HeaderNew
