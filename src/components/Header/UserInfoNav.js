import { LogOut } from 'lucide-react';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom'
import { changeStateValue } from '../../redux/MainReducer';

export default function UserInfoNav({closeNav}) {
    const dispatch = useDispatch()
    const navigate = useNavigate();

    const langPrefix = useSelector(state=>state.Data.langPrefix);
    const language = useSelector(state=>state.Data.language);
    const user = useSelector(state=>state.Data.user);
    // console.log(user)

    const logOutBtn = () => {
        localStorage.removeItem("celtGoMainToken");
        dispatch(changeStateValue({ name: "user", value: "" }));
        navigate("/");
    };
  return (
     <>
        {user == '' ? (
            <Link 
                onClick={() => closeNav()} 
                to={`/${langPrefix}login`} 
                className='w-[107px] h-[48px] inline-flex justify-center items-center rounded-[10px] border border-[var(--blue)] text-[var(--blue)] inter text-[16px]'
            >
                {language?.login_btn}
            </Link>
            ) : (
            <Link 
                to={`/${langPrefix}dashboard`}
                className='flex items-center gap-[10px] px-[10px] py-[6px] rounded-[10px]  transition-colors duration-200 group'
            >
                {/* Şəkil varsa foto, yoxdursa initials */}
                {user?.image_full_url ? (
                <img 
                    src={user.image_full_url} 
                    alt={user?.full_name}
                    className='w-[36px] h-[36px] rounded-full object-cover border border-gray-200'
                />
                ) : (
                <div className='w-[36px] h-[36px] rounded-full bg-blue-100 flex items-center justify-center text-[13px] font-medium text-blue-600 flex-shrink-0'>
                    {user?.full_name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                )}

                {/* Ad + rol */}
                <div className='flex flex-col leading-tight max-[768px]:hidden'>
                <span className='text-[14px] font-medium text-gray-800'>{user?.full_name}</span>
                {/* <span className='text-[12px] text-gray-400'>{user?.role || 'İstifadəçi'}</span> */}
                </div>

                {/* Chevron */}
                <button 
                className='hover:bg-red-100 p-[10px] rounded-[50px]'
                    onClick={logOutBtn}
                >
                    <LogOut />
                </button>
            </Link>
        )}
      </>
  )
}
