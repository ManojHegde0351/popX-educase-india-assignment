import avatar from '../assets/Ellipse114.png'
import cameraIcon from '../assets/Group1585.svg'

export default function Account() {
  return (
    <div className="w-[375px] h-[812px] relative flex flex-col bg-[#F7F8F9]">
      
      <div className="bg-[#FFFFFF] p-6">
        <h1 className="text-heading-lg">Account Settings</h1>
      </div>

      
      <div className="flex-1 bg-[#F7F8F9] p-6 relative">
        
        <div className="flex items-center gap-4 mb-4">
          <div className="relative">
            <img
              src={avatar}
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover"
            />
            <img
              src={cameraIcon}
              alt="Edit"
              className="absolute -bottom-1 -right-1 w-6 h-6"
            />
          </div>
          <div>
            <p className="text-body-md font-medium">Marry Doe</p>
            <p className="text-body-sm">Marry@gmail.com</p>
          </div>
        </div>

     
        <p className="text-body-md">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
          Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquam Erat, Sed Diam
        </p>

        <div
          className="absolute border-t border-dashed border-[#CBCBCB] opacity-100"
          style={{ top: "217px", left: "0px", width: "375px" }}
        />
      </div>

      <div
        className="absolute border-t border-dashed border-[#CBCBCB] opacity-100"
        style={{ top: "776px", left: "0px", width: "375px" }}
      />
    </div>
  )
}
