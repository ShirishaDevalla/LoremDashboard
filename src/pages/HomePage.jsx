import { NavLink } from "react-router-dom"
import HomeLogo from '../assets/images/HomeLogo.png'
import Logo from '../assets/images/Logo.png'
import DashboardLine from '../assets/images/DashboardLine.png'

export const HomePage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-500 flex items-center justify-center px-8">
            <div className="max-w-5xl w-full grid md:grid-cols-2 gap-10 items-center">


                <div className="relative flex justify-center">
                    <img src={HomeLogo} alt="Home Logo" className="w-[600px] md:w-[900px] object-contain drop-shadow-2xl" />
                </div>

               
                <div className="m-2">
                    <div className="flex mb-10">
                        <img src={Logo} alt="Logo" className="top-10 left-10 w-30 h-32  mr-10" />
                         <h1 className="text-5xl md:text-8xl font-extrabold text-gray-800 leading-tight">Lorem</h1>
                    </div>

                    
                    <img src={DashboardLine} alt="line" className="w-115 h-1 mb-10" />

                    <h1 className="text-[40px]">Structured content and metadata improve search engine visibility</h1>
                    <p className="text-gray-700 text-lg leading-relaxed mb-10">
                        Quick loading times enhance user satisfaction and reduce bounce rate.
                        A well-designed website provides a user-friendly interface with intuitive navigation.
                    </p>

                   
                    <div className="flex gap-4 mt-10 mb-10">
                        <NavLink to="/information">
                            <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300">
                                Get Started
                            </button>
                        </NavLink>
                        <NavLink to="/content">
                            <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow-md hover:bg-blue-200 transition duration-300">
                                Learn More
                            </button>
                        </NavLink>

                        
                    </div>
                </div>


            </div>
        </div>
    )
}
