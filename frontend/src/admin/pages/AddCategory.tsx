import React, { useState } from 'react';
import { useMutation } from 'react-query';
import * as categoryApiClient from "@/api/category-api-client";
import { useAppContext } from '@/contexts/AppContext';
import { Link } from 'react-router-dom';

interface CategoryFormData {
    name: string;
}
export default function AddCategory() {
    const [formData, setFormData] = useState<CategoryFormData>({ name: '' });
    const [error, setError] = useState<string | null>(null);
    const { showToast } = useAppContext();

    const mutation = useMutation(categoryApiClient.addCategory, {
        onSuccess: () => {
            showToast({ message: "Hotel Type Saved!", type: "SUCCESS" })
            setFormData({ name: '' }); // Clear form
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" })
        }
    });

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (!formData.name) {
            setError("This field is required!");
            return;
        }
        mutation.mutate(formData);
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
        setError(null);
    };

    return (
        <div className='flex flex-col gap-10 mb-5'>
            <h1 className='text-3xl font-bold'>Insert New Hotel Type</h1>
            <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
                <div>
                    <label
                        htmlFor="name"
                        className='text-gray-700 text-sm font-bold flex-1'
                    >Name:</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className='border-2 w-full rounded py-1 px-2 font-normal'
                    />
                    {error && <span className='text-red-500 font-semibold text-md py-2'>{error}</span>}
                </div>
                <span className="flex justify-end">
                    <Link to="/list-categories">
                        <button
                            className="bg-green-600 mx-1 text-white p-2 font-bold hover:bg-blue-500 text-xl disabled:bg-gray-500 rounded-lg"
                        >
                            Back
                        </button>
                    </Link>
                    <button
                        disabled={mutation.isLoading}
                        type="submit"
                        className="bg-blue-600 mx-1 text-white p-2 font-bold hover:bg-blue-500 text-xl disabled:bg-gray-500 rounded-lg"
                    >
                        {mutation.isLoading ? "Saving..." : "Save"}
                    </button>
                </span>
            </form>

            {mutation.isError && <span className='text-red-500'>Failed to add category.</span>}
        </div>
    );
}

