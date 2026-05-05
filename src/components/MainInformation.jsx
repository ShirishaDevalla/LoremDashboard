import { Link } from "react-router-dom"
import Setting from '../assets/images/Setting.png'
import LearnLogo from '../assets/images/LearnLogo.png'
import LearnLogo2 from '../assets/images/LearnLogo2.png'
import User from '../assets/images/User.png'
import Logout from '../assets/images/Logout.png'
import Dashboard1 from '../assets/images/Dashboard1.png'
import Mind from '../assets/images/Mind.png'

const MainInformation = () => {
  return (
    <div className="flex h-screen">

      
      <div className="bg-blue-200 h-full w-[325px] p-6 flex flex-col justify-between">

        
        <div>
          
          <div className="flex items-center mb-6">
            <Link to="/">
              <img className="h-12 w-12 mr-3" src={LearnLogo} alt="" />
            </Link>
            <p className="font-bold text-2xl">Lorem</p>
          </div>

         
          <div className="flex items-center justify-between mb-6">
            <button className="px-5 py-2 bg-purple-700 text-white font-semibold rounded-lg shadow-md hover:bg-purple-800 transition">
              + New Chat
            </button>
            <img src={LearnLogo2} alt="" className="h-10 w-10" />
          </div>

         
          <div className="text-sm text-gray-600 mb-2 flex justify-between">
            <span>Your conversations</span>
            <span className="text-blue-600 cursor-pointer hover:underline">
              Clear All
            </span>
          </div>

          <div className="space-y-2">
            <div className="p-2 rounded cursor-pointer hover:bg-white">
              Lorem Project...
            </div>
            <div className="p-2 rounded cursor-pointer hover:bg-white">
              Crypto Lending App
            </div>
            <div className="p-2 rounded cursor-pointer hover:bg-white">
              Operator Grammar Types
            </div>
          </div>

          <div className="text-sm text-gray-600 mb-2 flex justify-between">
            <span>Last 7 Days</span>
          </div>

         
          <div className="space-y-2">
            <div className="p-2 rounded cursor-pointer hover:bg-white">
              Crypto Leading App...
            </div>
            <div className="p-2 rounded cursor-pointer hover:bg-white">
              Mini State
            </div>
            <div className="p-2 rounded cursor-pointer hover:bg-white">
              Operator Grammar Types
            </div>
          </div>
        </div>

        
        <div className="flex items-center justify-between bg-white p-2 rounded-lg shadow-sm">
          <div className="flex items-center gap-2">
            <img src={Setting} alt="" className="h-8 w-8 rounded-full bg-blue-200" />
            <p className="text-sm font-medium">Setting</p>
          </div>

        </div>

        <div className="flex items-center justify-between bg-white p-2 rounded-lg shadow-sm">
          <div className="flex items-center gap-2">
            <img src={User} alt="" className="h-8 w-8 rounded-full" />
            <p className="text-sm font-medium">Sree</p>
          </div>
          <img src={Logout} alt="" className="h-5 w-5 cursor-pointer" />
        </div>

      </div>

      
      <div className="flex-1 bg-gray-100 p-6 relative">
        <div className="bg-white rounded-xl p-6 shadow-sm">

          <h2 className="text-xl font-semibold mb-2">
            "PupPic" - AI-powered Dog Walking Route Optimisation
          </h2>
          <p className="text-gray-600 text-sm mb-4">
            PupPic is a mobile app that utilizes AI to optimize dog walking routes...
          </p>
          <h2>
            PupPic is a mobile app that utilizes AI to optimize dog walking routes for busy pet owners. Users input their dog's breed, age, and desired walking duration. PupPic then generates personalized walking routes that consider factors like:
            Distance and terrain (suitable for the dog's breed and fitness level)
            Safety (avoiding high-traffic areas or leash-law restricted zones)
            Amenities (including nearby dog parks, waste disposal stations, and water fountains)
            Popularity (suggesting less crowded routes for shy dogs or exploring popular routes for social interaction)
          </h2>

          <div className="bg-blue-100 p-2 rounded-lg text-sm text-gray-700 space-y-2 mb-6 mt-2">
            <p>→ Market Opportunity : The global pet care market is expected to reach a staggering $326.6 billion by 2027, with a growing  segment focused on pet wellness and convenience.</p>
            <p>→ Convenience Factor : Busy pet owners often struggle to find time for optimal dog walking. PupPic addresses this need by providing efficient route suggestions.</p>
            <p>→ Improved Dog Health : Tailored walks based on breed and fitness level can enhance dog health and well-being.</p>
            <p>→ Safety and Security : Avoiding high-risk zones and providing real-time location tracking can offer peace of mind to dog owners. </p>
          </div>

          <div className="bg-gray-50 rounded-lg h-[195px] flex items-center justify-center">
            <div className="flex flex-col mb-3 mt-5">
              <p className="font-bold">Optimal Walking Time by Dog Breed</p>
              <img className='w-[1100px] h-[200px]' src={Dashboard1} alt="" />
            </div>
          </div>


        </div>

        <div className="flex justify-center mt-4">
          <button className="border border-blue-500 text-blue-500 px-4 py-2 rounded-full">
            Regenerate response
          </button>
        </div>

        
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[70%] bg-white shadow-md rounded-full px-4 py-2 flex items-center">
          <img src={Mind} alt="" />
          <input type="text"  placeholder="What's in your mind?..."  className="outline-none w-full" />
          <button className="bg-blue-500 text-white p-2 rounded-full ml-2">
            ➤
          </button>
        </div>

      </div>
    </div>
  )
}

export default MainInformation;