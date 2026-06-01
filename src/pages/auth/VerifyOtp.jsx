
function VerifyOtp() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-5">Verify OTP</h1>

            <form className="max-w-md mx-auto p-5">
                <div className="mb-5">
                    <label htmlFor="otp" className="block text-sm font-medium text-gray-700">
                        Enter OTP
                    </label>
                    <input
                        type="text"
                        id="otp"
                        name="otp"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>
            </form >
        </div >
    )
}

export default VerifyOtp
