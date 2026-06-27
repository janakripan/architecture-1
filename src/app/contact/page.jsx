"use client";

import { useFormik } from 'formik';
import * as Yup from 'yup';

export default function Contact() {
  const formik = useFormik({
    initialValues: {
      firstName: '',
      email: '',
      message: '',
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required('Required'),
      email: Yup.string().email('Invalid email address').required('Required'),
      message: Yup.string(), // The prompt design says 'Short answer' with no asterisk, so let's make it optional.
    }),
    onSubmit: (values, { resetForm }) => {
      // Simulate form submission
      console.log('Form Submitted', values);
      alert('Your message has been sent successfully.');
      resetForm();
    },
  });

  return (
    <div className="w-full flex flex-col text-[#3A2E24] min-h-screen relative">
      {/* Full Bleed Background */}
      <div className="absolute inset-0 w-[100vw] left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-[#FDFBF7] -z-10" />
      
      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pt-16 md:pt-24 pb-16 md:pb-24">
        
        {/* Left Column (Text & Form) */}
        <div className="md:col-span-6 flex flex-col pt-8 pr-4 md:pr-12">
          <h1 className="text-5xl md:text-6xl lg:text-7xl leading-[1.1] font-normal tracking-tight mb-8">
            Start a Conversation
          </h1>
          
          <p className="text-base md:text-lg leading-relaxed opacity-90 max-w-lg mb-16">
            Available for commissions worldwide. Let's discuss how we can tell the story of your next project and translate your architectural vision into a visual narrative.
          </p>
          
          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-10 w-full md:max-w-md">
            
            <div className="flex flex-col relative">
              <input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="First name *"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.firstName}
                className="bg-transparent border-b border-[#3A2E24] border-opacity-30 py-3 text-sm outline-none focus:border-opacity-100 transition-colors placeholder:text-[#3A2E24] placeholder:opacity-70"
              />
              {formik.touched.firstName && formik.errors.firstName ? (
                <div className="absolute top-full mt-1 text-xs text-red-700">{formik.errors.firstName}</div>
              ) : null}
            </div>

            <div className="flex flex-col relative">
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email *"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
                className="bg-transparent border-b border-[#3A2E24] border-opacity-30 py-3 text-sm outline-none focus:border-opacity-100 transition-colors placeholder:text-[#3A2E24] placeholder:opacity-70"
              />
              {formik.touched.email && formik.errors.email ? (
                <div className="absolute top-full mt-1 text-xs text-red-700">{formik.errors.email}</div>
              ) : null}
            </div>

            <div className="flex flex-col relative">
              <input
                id="message"
                name="message"
                type="text"
                placeholder="Short answer"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.message}
                className="bg-transparent border-b border-[#3A2E24] border-opacity-30 py-3 text-sm outline-none focus:border-opacity-100 transition-colors placeholder:text-[#3A2E24] placeholder:opacity-70"
              />
              {formik.touched.message && formik.errors.message ? (
                <div className="absolute top-full mt-1 text-xs text-red-700">{formik.errors.message}</div>
              ) : null}
            </div>

            <button
              type="submit"
              className="mt-6 bg-[#3A2E24] text-[#FDFBF7] py-3 px-8 w-full md:w-[180px] text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Send
            </button>
          </form>
        </div>

        {/* Right Column (Map) */}
        <div className="md:col-span-6 relative h-[50vh] md:h-auto min-h-[500px]">
          {/* Breaking out to the right edge */}
          <div className="absolute inset-0 md:w-[50vw] md:right-auto md:left-0 h-full -mx-4 md:mx-0">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.5684687262444!2d-122.39126468434771!3d37.77668617975878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808f7fd770b93dfd%3A0xce4f29ed1ea6117!2s500%20Terry%20A%20Francois%20Blvd%2C%20San%20Francisco%2C%20CA%2094158!5e0!3m2!1sen!2sus!4v1689284241940!5m2!1sen!2sus"
              className="w-full h-full border-0" 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
