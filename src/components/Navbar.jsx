import logo from '../assets/images/logoo.jpg'
const Navbar = () => {
  return (
    <div>
      {/* upper nav */}
      <div className='shodow bg-[#fdeae3]'>
        <div className='flex justify-between items-center'>
            {/* logo section */}
            <div>
                <a href="#" className='font-bold flex gap-2  text-2xl sm:text-3xl'>
                    <img src={logo} alt="logo" className='w-10'/> VineBuy
                </a>
            </div>
            {/* search bar and order section */}
            <div>
                {/* search bar */}
                <div className='group'>
                    <input type="text" name="" id="" 
                    className="w-48 sm:w-48 group-hover:w-72 transition-all 
                    duration-300 rounded-full border border-gray-300 focus:outline-none
                     focus:border focus:border-[#e66339] text-[#657e92] px-3 py-1"
                     placeholder='search...' />
                     

                </div>
                {/* order button */}
                <div>

                </div>
            </div>
        </div>

      </div>
      {/* lower Navbar */}
      <div>

      </div>
    </div>
  )
}

export default Navbar
