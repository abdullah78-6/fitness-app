import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaPhoneAlt } from "react-icons/fa";
function Footer(){
    return <div className="flex   bg-gray-900 text-white justify-between items-start mt-10 py-8 px-8 flex-wrap" id="foot">
        <div className="w-90 mt-0 ">
            <h1 className="text-orange-600 text-4xl">OUR FITNESS-APP </h1>
            <p className="text-2xl">This is your all-in-one platform for building strength, endurance,
            and confidence. Follow customized workout plans and track your fitness
            progress easily.</p>
           <div className="flex gap-4 mt-5 text-2xl">
          <a href="#"><FaFacebookF className="hover:text-orange-600 cursor-pointer" /></a>
          <a href="#"><FaInstagram className="hover:text-orange-600 cursor-pointer" /></a>
          <a href="#"><FaTwitter className="hover:text-orange-600 cursor-pointer" /></a>
          <a href="#"><FaYoutube className="hover:text-orange-600 cursor-pointer" /></a>
        </div> 
          

        </div>
          <div className="flex flex-col justify-center  min-w-[200px] mt-5 md:mt-0 lg:mt-0 xl:mt-0">
                <h1 className="text-orange-600 text-4xl">CONTACT-US</h1>
                <div className="flex gap-1 items-center ">
                <FaPhoneAlt className="text-orange-500" />
                <p className="text-2xl">9956xxxxxx</p>
                </div>
                <p className="text-2xl">fit-app@gmail.com</p>
            
        </div>
        <div className="w-80 flex-1 min-w-[280px] max-w-md">
            <h1 className="text-orange-600 text-2xl">SUBMIT YOUR REVIEWS FOR OUR EXERCISES  </h1>
            <div className="flex gap-3 mt-3 flex-wrap ">
            <input className="border-2 text-white border-orange-600 rounded-4xl p-3" type="text"placeholder="ENTER-REVIEWS"/>
            <button className="bg-orange-600 rounded-4xl p-3">SUBMIT</button>
            </div>
        </div>
        
    </div>

}
export default Footer;