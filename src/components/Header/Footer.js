import React, { Component } from 'react'
import logo from "../../images/logo/celtLogo6.png"
import app_store from "../../images/app_store_1.png"
import play_store from "../../images/Google-play-logo.jpg"
import { Link } from 'react-router-dom'
import { connect } from 'react-redux'
export class Footer extends Component {
  render() {
    const{langPrefix, language}=this.props;
    return (
        // <footer className='bg-white pt-[32px] flex flex-col justify-between'>
        //     <div className='max-w-[1200px] ml-auto mr-auto max-[1240px]:ml-[20px] max-[1240px]:mr-[20px]'>
        //         <div className='flex flex-col items-center'>
        //            <Link onClick={()=>window.scrollTo(0,0)} to={`/${this.props.langPrefix}`}>
        //                 <img src={logo} className='w-[210px] ' alt="Logo" />
        //            </Link>
        //             <nav className='mt-[23px]'>
        //                 <ul className='flex items-center justify-center gap-[50px] max-[600px]:flex-col max-[600px]:gap-[10px]'>
        //                     <li>
        //                         <Link className='text-[14px] font-regular' to={`/${this.props.langPrefix}countries`}>{this.props?.language?.nav_3}</Link>
        //                     </li>
        //                     <li>
        //                         <Link className='text-[14px] font-regular' to={`/${this.props.langPrefix}subjects`}>{this.props?.language?.nav_6}</Link>
        //                     </li>
        //                     <li>
        //                         <Link className='text-[14px] font-regular' to={`/${this.props.langPrefix}accepted-students`}>{this.props?.language?.nav_7}</Link>
        //                     </li>
        //                     <li>
        //                         <Link className='text-[14px] font-regular' to={`/${this.props.langPrefix}blog`}>{this.props?.language?.nav_8}</Link>
        //                     </li>

                            
        //                 </ul>
        //             </nav>
        //             {/* <div className='flex items-center justify-center gap-[9px] mt-[39px]'>
        //                 <a href='#'>
        //                     <img className='w-[160px]' src={app_store} alt={'App Store'} />
        //                 </a>
        //                 <a href='#'>
        //                     <img  className='w-[160px]' src={play_store} alt={'Play Store'} />
        //                 </a>
        //             </div> */}
        //         </div>
        //     </div>
        //     <div className='flex justify-center h-[35px] bg-gray-100 items-center mt-[67px] gap-[20px] max-[350px]:flex-col max-[350px]:h-auto max-[350px]:p-[20px_0]'>
        //         <p className='text-[12px]'>© 2024 All Rights Reserved</p>

        //         <a className='text-[12px]' target='_blank' href='https://celtgo.com/privacy'>Privacy Policy</a>
        //         <a className='text-[12px]' target='_blank' href='https://celtgo.com/terms-condition'>Terms of Use</a>
        //     </div>
        // </footer>

        <footer className="bg-[#002C77] text-white pt-16 pb-8 font-sans">
      <div className="container mx-auto px-6 lg:px-20">
        
        {/* Üst tərəf: Loqo və CTA */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-white/10 pb-10 mb-10">
          <div className="mb-6 md:mb-0">
            <div className=''>
                <img src={logo} className='w-[134px] h-[40px]' alt="Logo" />
            </div>
            <p className="mt-2 text-blue-100/70 max-w-sm">
              Süni intellekt dəstəkli xaricdə təhsil platforması. Gələcəyinizi bizimlə planlayın.
            </p>
          </div>
          {/* <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
            İndi Təhsil Planı Hazırla
          </button> */}
        </div>

        {/* Orta tərəf: Linklər Qrupu */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Xidmətlər */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-l-4 border-orange-500 pl-3">Xidmətlər</h3>
            <ul className="space-y-2 text-blue-100/80">
              <li><Link to={`/${langPrefix}countries`} className="hover:text-orange-400 transition-colors">{language?.nav_1}</Link></li>
              <li><Link to={`/${langPrefix}subjects`} className="hover:text-orange-400 transition-colors">{language?.section_title5}</Link></li>
              <li><Link to={`/${langPrefix}accepted-students`} className="hover:text-orange-400 transition-colors">{language?.nav_3} </Link></li>
              <li><Link to={`/${langPrefix}booking`} className="hover:text-orange-400 transition-colors">{language?.nav_2}</Link></li>
            </ul>
          </div>

          {/* Resurslar */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-l-4 border-orange-500 pl-3">Resurslar</h3>
            <ul className="space-y-2 text-blue-100/80">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Bloqlar</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Təqaüdlər</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Tədbirlər</a></li>
            </ul>
          </div>

          {/* Şirkət */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-l-4 border-orange-500 pl-3">Şirkət</h3>
            <ul className="space-y-2 text-blue-100/80">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Haqqımızda</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Komandamız</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Karyera</a></li>
              <li><a to={`/${langPrefix}contact`} className="hover:text-orange-400 transition-colors">{language?.nav_5}</a></li>
            </ul>
          </div>

          {/* Əlaqə Məlumatları */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-l-4 border-orange-500 pl-3">{language?.nav_5}</h3>
            <div className="text-blue-100/80 space-y-3 text-sm">
              <p className="flex items-start">
                <span className="mr-2">📍</span>
                Xocalı prospekti 14, Bakı, Azərbaycan
              </p>
              <p className="flex items-center">
                <span className="mr-2">📞</span>
                <a href="tel:+994508686114" className="hover:text-orange-500 transition-colors cursor-pointer">
                    +994 50 868 61 14
                </a>
              </p>
              <p className="flex items-center">
                <span className="mr-2">✉️</span>
                <a target="_blank" href="mailto:info@celtgo.com" className="hover:text-orange-500 transition-colors cursor-pointer">
                    info@celtgo.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Alt Bar: Copyright */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-blue-200/50">
          <p>© 2026 CELT. Bütün hüquqlar qorunur.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {/* <a href="#" className="hover:text-white transition-colors">Məxfilik Siyasəti</a> */}
            {/* <a href="#" className="hover:text-white transition-colors">İstifadə Qaydaları</a> */}
          </div>
        </div>
      </div>
    </footer>
    )
  }
}
const mapStateToProps = (state) =>({
    language: state.Data.language,
    langPrefix: state.Data.langPrefix,
})
export default connect(mapStateToProps)(Footer)
