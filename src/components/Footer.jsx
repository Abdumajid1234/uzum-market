import React from 'react'
import '../components/components.css'
import apple from '../assets/apple logo.png'
import play from '../assets/play.png'
import insta from '../assets/insta.webp'
import youtube from '../assets/youtube-youtube-svgrepo-com.svg'
import facebook from '../assets/facebook.webp'
import telegram from '../assets/telegram.webp'

const footer = () => {
  return (

    <div className='box'>

      <footer className="footer">

        <div className="footer-top">

          <div className="footer-column">

            <div className="x">

              <h4 className='ht'>Biz haqimizda</h4>

              <i class="fa-sharp fa-light fa-angle-down"></i>

            </div>

            <a href="#">Topshirish punktlari</a>

            <a href="#">Vakansiyalar</a>

          </div>

          <div className="footer-column">
           
            <div className="x">

              <h4 className='ht'>Foydalanuvchilarga</h4>

              <i class="fa-sharp fa-light fa-angle-down"></i>

            </div>
           
            <a href="#">Biz bilan bog‘lanish</a>
           
            <a href="#">Savol-Javob</a>
          
          </div>

          <div className="footer-column">
          
            <div className="x">

              <h4 className='ht'>Tadbirkorlarga</h4>

              <i class="fa-sharp fa-light fa-angle-down"></i>

            </div>
          
            <a href="#">Uzumda soting</a>
          
            <a href="#">Sotuvchi kabinetiga kirish</a>
          
            <a href="#">Topshirish punktini ochish</a>
          
          </div>

          <div className="footer-column">
          
            <h4 className='q'>Ilovani yuklab olish</h4>
            
          
            <div className="store-buttons">
          
              <div className="iconn">

                <img src={apple} alt="" />

                <p>AppStore</p>

              </div>
              
              <div className="iconn">

                <img src={play} alt="" />

                <p>Google Play</p>

              </div>

            </div>

            <h4 className="social-title">Uzum ijtimoiy tarmoqlarda</h4>

            <div className="social-icons">

              <img src={insta} alt="" />

              <img src={telegram} alt="" />

              <img src={facebook} alt="" />

              <img src={youtube} alt="" />

            </div>

          </div>

        </div>


        <div className="footer-bottom">

          <div className="footer-links">
            
            <a href="#">Maxfiylik kelishuvi</a>
            
            <a href="#">Foydalanuvchi kelishuvi</a>
          
          </div>
          
          <p>«2025© XK MCHJ «UZUM MARKET». STIR 309376127. Barcha huquqlar himoyalangan»</p>
        
        </div>

        <div className="chiziq"></div>

      </footer>

    </div>
  )
  
}

export default footer