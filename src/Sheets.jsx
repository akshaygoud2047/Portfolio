import React from "react";

function Sheets() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const scriptURL =
      "https://script.google.com/macros/s/AKfycbzT0phw7C2UeJguTTy2zZniO02BPcLr-nabmgxmEcyyq8iCbHd7qOh_PSsaaMjuqJvBhQ/exec";

    const formData = new URLSearchParams({
      Name: form.name.value,
      Email: form.email.value,
      Subject: form.subject.value,
      Message: form.message.value,
    });

    try {
      await fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      alert("Your message has been submitted!");
      form.reset();
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Unable to send message. Please try again.");
    }
  };

  const inputStyle =
    "w-full px-4 py-3 text-sm sm:text-base rounded-lg border border-gray-300 bg-gray-50 text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition duration-300";

  const labelStyle = "block text-sm font-semibold text-gray-700 mb-2";

  return (
    <div className="w-full max-w-2xl mx-auto bg-white p-5 sm:p-8 rounded-xl shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* FULL NAME */}
        <div>
          <label htmlFor="name" className={labelStyle}>
            Full Name
          </label>

          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            required
            className={inputStyle}
          />
        </div>

        {/* EMAIL ADDRESS */}
        <div>
          <label htmlFor="email" className={labelStyle}>
            Email Address
          </label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email address"
            required
            className={inputStyle}
          />
        </div>

        {/* SUBJECT */}
        <div>
          <label htmlFor="subject" className={labelStyle}>
            Subject
          </label>

          <input
            id="subject"
            type="text"
            name="subject"
            placeholder="Enter subject"
            required
            className={inputStyle}
          />
        </div>

        {/* MESSAGE */}
        <div>
          <label htmlFor="message" className={labelStyle}>
            Your Message
          </label>

          <textarea
            id="message"
            name="message"
            rows="4"
            placeholder="Write your message here..."
            required
            className={`${inputStyle} resize-y min-h-28`}
          />
        </div>

        {/* SUBMIT BUTTON */}
        <div>
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 bg-black text-white text-sm sm:text-base font-semibold rounded-lg hover:bg-blue-600 transition duration-300"
          >
            Send Message
            <span className="ml-2">✉</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default Sheets;
