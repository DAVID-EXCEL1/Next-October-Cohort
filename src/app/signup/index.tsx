
"use client"
import Link from 'next/link'
import React from 'react'

const SignUp = () => {
    return (
        <div>

            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
                <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Create Your Account</h2>
                    <form className="space-y-4">
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                            Sign Up
                        </button>
                    </form>
                    <p className="text-sm text-gray-600 mt-4">
                        Already have an account? <Link href="/signin" className="text-blue-600 hover:underline">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default SignUp