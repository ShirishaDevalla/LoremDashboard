import { Link } from "react-router-dom"
import Setting from '../assets/images/Setting.png'
import LearnLogo from '../assets/images/LearnLogo.png'
import LearnLogo1 from '../assets/images/LearnLogo1.png'
import LearnLogo2 from '../assets/images/LearnLogo2.png'
import LearnLogo3 from '../assets/images/LearnLogo3.png'
import LearnLogo4 from '../assets/images/LearnLogo4.png'
import User from '../assets/images/User.png'
import Logout from '../assets/images/Logout.png'
import Dashboard2 from '../assets/images/Dashboard2.png'
import DashboardLogo from '../assets/images/DashboardLogo.png'

const Content = () => {
  return (
    <div className="flex h-screen">


      <div className="bg-blue-200 w-[119px] p-4 flex flex-col justify-between">


        <div>
          <div className="flex items-center mb-6">
            <Link to="/">
              <img className="h-10 w-10" src={LearnLogo} alt="" />
            </Link>
          </div>


          <div className="flex flex-col items-center gap-4">
            <img src={LearnLogo1} alt="" />
            <img src={LearnLogo2} alt="" />
            <img src={LearnLogo3} alt="" />
            <img src={LearnLogo4} alt="" />
          </div>
        </div>


        <div className="space-y-3">
          <div className="flex items-center justify-center bg-white p-2 rounded-lg shadow-sm">
            <img src={Setting} alt="" className="h-6 w-6" />
          </div>

          <div className="flex items-center justify-between bg-white p-2 rounded-lg shadow-sm">
            <img src={User} alt="" className="h-6 w-6 rounded-full" />
            <img src={Logout} alt="" className="h-4 w-4 cursor-pointer" />
          </div>
        </div>
      </div>


      <div className="flex-1 bg-gray-100 p-6 overflow-auto">

        <div className="bg-white rounded-xl p-6 shadow-sm">

          <div className="flex">
            <img src={DashboardLogo} alt="" className="mb-4" />

            <h2 className="text-xl font-semibold mb-2">
              "PupPic" - AI-powered Dog Walking Route Optimisation
            </h2>
          </div>

          <p className="text-gray-600 text-sm mb-4">
            PupPic is a mobile app that utilizes AI to optimize dog walking routes...
          </p>

          <p className="text-sm text-gray-700 mb-4">
            PupPic generates personalized walking routes considering distance,
            safety, amenities, and popularity for better dog health and experience.
            PupPic generates personalized walking routes considering distance,
            safety, amenities, and popularity for better dog health and experience.
          </p>

          <div className="bg-blue-100 p-3 rounded-lg text-sm text-gray-700 space-y-2 mb-6">
            <p>→ Market Opportunity : The global pet care market is expected to reach a staggering $326.6 billion by 2027, with a growing  segment focused on pet wellness and convenience.</p>
            <p>→ Convenience Factor : Busy pet owners often struggle to find time for optimal dog walking. PupPic addresses this need by providing efficient route suggestions.</p>
            <p>→ Improved Dog Health : Tailored walks based on breed and fitness level can enhance dog health and well-being.</p>
            <p>→ Safety and Security : Avoiding high-risk zones and providing real-time location tracking can offer peace of mind to dog owners. </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <p className="font-bold mb-3">
              Optimal Walking Time by Dog Breed
            </p>
            <img
              className="w-[373px] h-[224px]"
              src={Dashboard2}
              alt=""
            />
          </div>

        </div>

      </div>

    </div>
  )
}

export default Content;