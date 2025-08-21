import { Link } from 'react-router-dom'

export default function Welcome() {
  return (
    <div className="w-[375px] h-[812px] flex flex-col justify-end bg-[#F7F8F9] p-6">
     
      <h1 className="text-heading-xl mb-2">Welcome to PopX</h1>

      
      <p className="text-body-sm mb-6">
        Lorem ipsum dolor sit amet, <br />consectetur adipiscing elit,
      </p>

  
      <Link to="/register" className="block">
        <button className="w-full py-3 mb-3 rounded-lg bg-brand-600 text-button hover:opacity-95">
          Create Account
        </button>
      </Link>
      <Link to="/login" className="block">
        <button className="w-full py-3 rounded-lg bg-brand-200 text-gray-700 font-medium hover:opacity-95">
          Already Registered? Login
        </button>
      </Link>
    </div>
  )
}
