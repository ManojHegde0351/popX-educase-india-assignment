import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    company: '',   
    agency: 'yes'
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    let newErrors = {}
    if (!form.name) newErrors.name = 'Full Name is required'
    if (!form.phone) newErrors.phone = 'Phone number is required'
    if (!form.email) newErrors.email = 'Email address is required'
    if (!form.password) newErrors.password = 'Password is required'

    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      navigate('/account')
    }
  }

  return (
    <div className="w-[375px] h-[812px] flex flex-col justify-start bg-[#F7F8F9] p-6">
     
      <h1 className="text-heading-xl mb-4">
        Create your <br /> PopX account
      </h1>

      <form className="space-y-4">
        {[
          { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Marry Doe', required: true },
          { name: 'phone', label: 'Phone number', type: 'text', placeholder: 'Marry Doe', required: true },
          { name: 'email', label: 'Email address', type: 'email', placeholder: 'Marry Doe', required: true },
          { name: 'password', label: 'Password', type: 'password', placeholder: 'Marry Doe', required: true },
          { name: 'company', label: 'Company name', type: 'text', placeholder: 'Marry Doe', required: false },
        ].map(field => (
          <div key={field.name} className="relative">
           
            <label className="absolute -top-2 left-3 px-1 text-xs font-medium text-[#6A0DFF] z-20 bg-[#F7F8F9]">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </label>

            <input
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              value={form[field.name]}
              onChange={handleChange}
              className={`w-full border rounded-lg px-3 pt-4 pb-2 focus:outline-none focus:ring-2 transition hover:opacity-95 relative z-10
                ${
                  errors[field.name] && field.required
                    ? 'border-red-500 focus:ring-red-300'
                    : 'border-gray-300 focus:ring-brand-400'
                }
              `}
            />

            {errors[field.name] && field.required && (
              <p className="text-body-error mt-1">{errors[field.name]}</p>
            )}
          </div>
        ))}

        {/* Radio buttons */}
        <div className="pt-2">
          <label className="block text-sm font-medium text-gray-800 mb-2">
            Are you an Agency? <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center gap-8">
            <label className="inline-flex items-center gap-2 text-sm font-normal">
              <input
                type="radio"
                name="agency"
                value="yes"
                checked={form.agency === 'yes'}
                onChange={handleChange}
                className="accent-[#6A0DFF]"
              />
              <span>Yes</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-normal">
              <input
                type="radio"
                name="agency"
                value="no"
                checked={form.agency === 'no'}
                onChange={handleChange}
                className="accent-[#6A0DFF]"
              />
              <span>No</span>
            </label>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="w-full py-3 bg-brand-600 rounded-lg text-button transition hover:opacity-95"
        >
          Create Account
        </button>
      </form>
    </div>
  )
}
