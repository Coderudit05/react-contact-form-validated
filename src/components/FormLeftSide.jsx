import React, { useState } from 'react'
import { MdOutlineMessage } from "react-icons/md";
import { MdCall } from "react-icons/md";
import { HiOutlineMail } from "react-icons/hi";


function FormLeftSide() {

    // here we are creating state for form data because hame form submit karne ke baad data clear karna hai aur data ko handle karna hai 
    const [formData, setFormData] = useState({
        name: '', // initially empty
        email: '', // initially empty
        message: '' // initially empty
    });

    const [errors, setErrors] = useState({}); // state for form errors

    // function to handle input changes 
    // ye function tab call hoga jab bhi koi input field change hogi matlab user kuch type karega aur hum usko state me update karenge kyonki react me hum controlled components use kar rahe hai
    // esliye hum har input field me onChange event lagayenge aur usme ye function call karenge

    const handleInputChange = (e) => {
        // yaha par e.target.name se hume pata chalega ki konsa input field change hua hai aur e.target.value se hume naya value milega
        const { name, value } = e.target; // yahs se hamne ab name aur value ko extract kar liya

        // ab hum state ko update karenge
        setFormData(prevData => (
            { ...prevData, [name]: value } // [name] : value iska matlab hai ki jo bhi field change hua hai uska naam use karke usko naya value de dena aur baaki fields ko waise ka waise rakhna
        ))

        // jab user galti sudhar raha hai to error message ko clear kar dena chahiye
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' })); // clear error for the field being edited
        }
    };

    // console.log(formData)

    // Validation function
    // ye function check karega ke saara data sahe hai ya nahi

    function validateForm() {
        const newErrors = {}; // Ek empty object jisme hum errors store karenge

        // Name validation
        // pahale check kro ke  kahe name field empty to nahi hai
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        // Agar name hai to check kro ke kam se kam 2 characters to hai ya nahi
        else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        // Email validation
        // yaha pahale check kro ke email field empty to nahi hai
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        }
        // agar email empty nhe hai toh check kro ke email valid format me hai ya nahi

        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            // This regex checks: something@something.something
            newErrors.email = 'Please enter a valid email address';
        }

        // Message validation
        // pahale check kro ke message field empty to nahi hai

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        }
        // agar message empty nhe hai toh check kro ke message kam se kam 10 characters ka to hai
        else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        // Sabhi errors ko state me set kar do
        setErrors(newErrors);

        // aga koi bhi error hai toh true return kro, else false return kro
        // Object.keys(newErrors).length ye check karta hai ke newErrors object me kitne keys hai, agar 0 hai toh matlab koi error nahi hai

        return Object.keys(newErrors).length === 0;
    }

    // Form submition function

    function handleSubmit(e) {
        e.preventDefault(); // ye line isliye likhi hai taki form submit hone par page reload na ho

        // ab hum validation function ko call karenge
        if (validateForm()) {
            // agar form valid hai toh yaha par hum form submit karenge
            console.log('Form submitted successfully:', formData);

            // ab submit hone ke baad ham message show kro as alert
            alert('Form submitted successfully!');

            // ab form submit hone kai baad form ko clear kr do

            setFormData({
                name: '',
                email: '',
                message: ''
            })
        }
        else {
            // agar errors hai toh yaha par hum kuch nahi karenge kyonki errors state me already set ho chuke hai aur hum unko UI me show kar denge
            console.log('Form has errors:', errors);

            // alert to inform user about errors
            alert('Please fix the errors in the form before submitting.');
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className='w-[35%] h-full bg-white flex flex-col gap-4 p-8'>
            {/* Top Buttons Row */}
            <div className='flex gap-4 w-full'>
                <button className='flex items-center justify-center gap-2 bg-black text-white px-4 py-3 rounded-md flex-1 font-semibold text-sm hover:bg-gray-800 transition'>
                    <MdOutlineMessage size={22} /> VIA SUPPORT CHAT
                </button>
                <button className='flex items-center justify-center gap-2 bg-black text-white px-4 py-3 rounded-md flex-1 font-semibold text-sm hover:bg-gray-800 transition'>
                    <MdCall size={22} /> VIA CALL
                </button>
            </div>

            {/* Email Form Button */}
            <button className='flex items-center justify-center gap-2 border-2 border-black px-4 py-3 rounded-md w-full font-semibold text-sm hover:bg-gray-50 transition'>
                <HiOutlineMail size={22} /> VIA EMAIL FORM
            </button>

            {/* Form Fields */}
            <div className='flex flex-col gap-5 w-full mt-4'>
                {/* Name Field */}
                {/* value : iska matlab hai ki ye input field ka value hai jo ki formData se aa raha hai usko represent karta hai */}
                <div className='relative'>
                    <input
                        placeholder='Enter Your Name'
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        type="text"
                        className={`w-full px-4 py-3 border rounded focus:outline-none transition ${
                            errors.name ? 'border-red-500' : 'border-gray-400 focus:border-black'
                        }`}
                    />
                    <label className='absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-gray-700'>
                        Name
                    </label>
                    {errors.name && <p className='text-red-500 text-xs mt-1 ml-1'>⚠️ {errors.name}</p>}
                </div>

                {/* Email Field */}
                <div className='relative'>
                    <input
                        placeholder='Enter Your Email'
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        type="email"
                        className={`w-full px-4 py-3 border rounded focus:outline-none transition ${
                            errors.email ? 'border-red-500' : 'border-gray-400 focus:border-black'
                        }`}
                    />
                    <label className='absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-gray-700'>
                        E-Mail
                    </label>
                    {errors.email && <p className='text-red-500 text-xs mt-1 ml-1'>⚠️ {errors.email}</p>}
                </div>

                {/* Text Area */}
                <div className='relative'>
                    <textarea
                        rows={2}
                        placeholder='Enter Your Message'
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded resize-none focus:outline-none transition ${
                            errors.message ? 'border-red-500' : 'border-gray-400 focus:border-black'
                        }`}
                    ></textarea>
                    <label className='absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-gray-700'>
                        TEXT
                    </label>
                    {errors.message && <p className='text-red-500 text-xs mt-1 ml-1'>⚠️ {errors.message}</p>}
                </div>

                {/* Submit Button */}
                <div className='flex justify-end'>
                    <button
                        type='submit'
                        className='bg-black text-white px-8 py-3 rounded-md font-semibold text-sm hover:bg-gray-800 transition'>
                        SUBMIT
                    </button>
                </div>
            </div>
        </form>
    )
}

export default FormLeftSide