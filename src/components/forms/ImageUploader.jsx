import React, { useState } from 'react'
import { MdClose } from 'react-icons/md'
import { FaPlus } from 'react-icons/fa'
import { toast } from 'react-toastify';

export default function ImageUploader({ images, updateImages }) {

    const handleFiles = (files) => {
        const fileArr = Array.from(files);

        const fileList = fileArr.map((file) => ({
            src: URL.createObjectURL(file),
            file
        }));

        updateImages((prev) => {
            const combined = [...prev, ...fileList];
            const seen = new Set();
            const deduped = combined.filter(item => {
                if (item.file) {
                    const name = item.file.name;
                    if (seen.has(name)) return false;
                    seen.add(name);
                }
                return true;
            });
            return deduped;
        });
    };



    const handleInputChange = (e) => {
        const target = e.target.files;

        if (target) {
            const validatedFiles = Array.from(target).every((file) => {
                return file.type.startsWith('image/')
            })

            if (validatedFiles) {
                handleFiles(target)
            } else {
                toast.error("Select Image files only!")
            }
        }
    }

    const removeImage = (index) => {
        const updated = [...images];
        updated.splice(index, 1);
        updateImages(updated);
    };

    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Images*</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
                {images.length === 0 ? (

                    <div className="space-y-1 text-center">
                        <svg
                            className="mx-auto h-12 w-12 text-gray-400"
                            stroke="currentColor"
                            fill="none"
                            viewBox="0 0 48 48"
                            aria-hidden="true"
                        >
                            <path
                                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <div className="flex text-sm text-gray-600">
                            <label
                                htmlFor="file-upload"
                                className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none"
                            >
                                <span>Upload files</span>
                                <input
                                    onChange={handleInputChange}
                                    id="file-upload"
                                    name="images"
                                    type="file"
                                    accept="image/*"
                                    className="sr-only"
                                    multiple />
                            </label>
                            <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </div>
                )
                    :
                    (
                        <div className="flex flex-wrap items-center gap-4">

                            {images.map((img, i) =>
                                <div key={i} className="relative block size-40 bg-slate-100 rounded-md shadow-md">

                                    <img
                                        src={img?.src ? img.src : img}
                                        alt={`Image + ${i + 1}`}
                                        className="size-full object-cover"
                                    />

                                    <button
                                        onClick={removeImage}
                                        type="button"
                                        variant="icon"
                                        size="icon"
                                        className="absolute top-0 right-0 text-white bg-black"
                                    >
                                        <MdClose className="size-6" />
                                    </button>
                                </div>
                            )}
                            <div className="size-40 bg-slate-100 rounded-md">
                                <label htmlFor="add-more" className="size-full flex items-center justify-center cursor-pointer" >
                                    <FaPlus className="size-8 text-gray-400" />
                                </label>
                                <input
                                    onChange={handleInputChange}
                                    id="add-more"
                                    name="images"
                                    type="file"
                                    accept="image/*"
                                    className="sr-only hidden"
                                    multiple />
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
    )
}
