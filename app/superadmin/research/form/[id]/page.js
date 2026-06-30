"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm, FormProvider, useWatch } from 'react-hook-form';
import { PiFloppyDisk, PiXCircle, PiSpinnerGap, PiCalendarDots, PiWarningCircle, PiImageSquare } from 'react-icons/pi';
import { toast } from 'react-toastify';
import Link from 'next/link';
import FormField from '@/components/custom/base/fields/formField';
import {
    useAdminGetResearchPaperByIdQuery,
    useAdminCreateResearchPaperMutation,
    useAdminUpdateResearchPaperMutation,
} from '@/app/lib/redux/features/research/researchApiSlice';
import Image from 'next/image';
import CategoryChipInput from '@/components/custom/base/fields/CategoryChipInput';
import { convertToDirectGoogleDriveImageUrl } from '@/utils/imageUtils';

const emptyLexicalJsonString = '{"root":{"children":[{"children":[],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';

const statusOptions = [
    { value: 'Draft', label: 'Draft' },
    { value: 'Pending Review', label: 'Pending Review' },
    { value: 'Published', label: 'Published' },
    { value: 'Archived', label: 'Archived' },
];

const ImageUrlPreview = ({ control }) => {
    const imageUrlValue = useWatch({ control, name: 'imageUrl' });
    const [previewUrl, setPreviewUrl] = useState('');
    const [isValidImage, setIsValidImage] = useState(null);

    useEffect(() => {
        if (imageUrlValue) {
            const directUrl = convertToDirectGoogleDriveImageUrl(imageUrlValue, null);
            if (directUrl && directUrl !== imageUrlValue) {
                setPreviewUrl(directUrl);
                setIsValidImage(null);
            } else if (directUrl && directUrl.match(/\.(jpeg|jpg|gif|png|webp)$/i)) {
                setPreviewUrl(directUrl);
                setIsValidImage(null);
            } else if (directUrl === null && imageUrlValue.includes('drive.google.com')) {
                setPreviewUrl('');
                setIsValidImage(false);
            }
            else {
                setPreviewUrl('');
                setIsValidImage(imageUrlValue ? false : null);
            }
        } else {
            setPreviewUrl('');
            setIsValidImage(null);
        }
    }, [imageUrlValue]);

    if (!previewUrl && !imageUrlValue) {
        return null;
    }

    if (!previewUrl && imageUrlValue) {
        return (
            <div className="mt-2 p-3 border border-dashed border-red-300 rounded-md bg-red-50 text-center">
                <PiWarningCircle className="mx-auto h-8 w-8 text-red-400 mb-1" />
                <p className="text-xs text-red-600">Invalid image URL or unsupported Google Drive link format.</p>
            </div>
        );
    }

    return (
        <div className="mt-3 p-3 border border-dashed border-gray-300 rounded-md bg-gray-50/50 text-center">
            <p className="text-xs text-gray-500 mb-2">Image Preview:</p>
            {previewUrl ? (
                <div className="relative w-full max-w-xs mx-auto aspect-video rounded overflow-hidden shadow">
                    <Image
                        key={previewUrl}
                        src={previewUrl}
                        alt="Image Preview"
                        layout="fill"
                        objectFit="contain"
                        onError={() => {
                            console.error("Preview image failed to load:", previewUrl);
                            setIsValidImage(false);
                        }}
                        onLoad={() => {
                            setIsValidImage(true);
                        }}
                        unoptimized={true}
                    />
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-32 text-gray-400">
                    <PiImageSquare size={32} />
                    <p className="text-xs mt-1">Enter a valid image URL to see preview</p>
                </div>
            )}
            {isValidImage === false && previewUrl && (
                <p className="text-xs text-red-500 mt-2">Could not load image. Check URL and sharing permissions.</p>
            )}
            {isValidImage === true && (
                <p className="text-xs text-green-600 mt-2">Image preview loaded successfully.</p>
            )}
        </div>
    );
};

const ResearchFormPage = () => {
    const router = useRouter();
    const params = useParams();
    const researchPaperIdOrAction = params.id;

    const isEditMode = researchPaperIdOrAction && researchPaperIdOrAction !== 'create';
    const currentPaperId = isEditMode ? researchPaperIdOrAction : null;

    const [isDateOpen, setIsDateOpen] = useState(false);

    const {
        data: paperDataToEdit,
        isLoading: isFetchingData,
        isError: isFetchError,
        error: fetchError,
        refetch: refetchPaperData,
    } = useAdminGetResearchPaperByIdQuery(currentPaperId, {
        skip: !isEditMode,
    });

    const [createResearchPaper, { isLoading: isCreating }] = useAdminCreateResearchPaperMutation();
    const [updateResearchPaper, { isLoading: isUpdating }] = useAdminUpdateResearchPaperMutation();

    const methods = useForm({
        mode: 'onChange',
        defaultValues: {
            title: '',
            slug: '',
            author: '',
            publicationDate: null,
            excerpt: '',
            imageUrl: '',
            categoryTags: [], // Changed to array
            fullContentJson: emptyLexicalJsonString,
            linkedinPostUrl: '',
            status: statusOptions[0],
            metaTitle: '',
            metaDescription: '',
            metaKeywords: '',
        }
    });

    const { handleSubmit, reset, control, formState: { errors } } = methods;
    const isLoadingMutation = isCreating || isUpdating;

    useEffect(() => {
        if (isEditMode && paperDataToEdit) {
            reset({
                title: paperDataToEdit.title || '',
                author: paperDataToEdit.author || '',
                publicationDate: paperDataToEdit.publicationDate ? new Date(paperDataToEdit.publicationDate) : null,
                excerpt: paperDataToEdit.excerpt || '',
                imageUrl: paperDataToEdit.imageUrl || '',
                categoryTags: Array.isArray(paperDataToEdit.categoryTags) ? paperDataToEdit.categoryTags : [],
                fullContentJson: paperDataToEdit.fullContentJson || emptyLexicalJsonString,
                linkedinPostUrl: paperDataToEdit.linkedinPostUrl || '',
                status: statusOptions.find(opt => opt.value === paperDataToEdit.status) || statusOptions[0],
                slug: paperDataToEdit.slug || "",
                metaTitle: paperDataToEdit.metaTitle || '',
                metaDescription: paperDataToEdit.metaDescription || '',
                metaKeywords: Array.isArray(paperDataToEdit.metaKeywords) ? paperDataToEdit.metaKeywords.join(', ') : '',
            });
        } else if (!isEditMode) {
            reset({
                title: '', 
                author: '', 
                publicationDate: null, 
                excerpt: '', 
                imageUrl: '',
                categoryTags: [], 
                fullContentJson: emptyLexicalJsonString, 
                linkedinPostUrl: '',
                status: statusOptions[0], 
                slug: '',
                metaTitle: '', 
                metaDescription: '', 
                metaKeywords: '',
            });
        }
    }, [isEditMode, paperDataToEdit, reset]);

    const onSubmit = async (formData) => {
        const payload = {
            ...formData,
            status: formData.status?.value,
            publicationDate: formData.publicationDate ? new Date(formData.publicationDate).toISOString() : null,
            categoryTags: Array.isArray(formData.categoryTags) ? formData.categoryTags : [],
            metaKeywords: formData.metaKeywords ? formData.metaKeywords.split(',').map(k => k.trim()).filter(Boolean) : [],
        };
        delete payload.isActive;


        try {
            if (isEditMode && currentPaperId) {
                await updateResearchPaper({ id: currentPaperId, ...payload }).unwrap();
                toast.success(`Research paper "${payload.title}" updated successfully!`, { position: "top-center" });
            } else {
                await createResearchPaper(payload).unwrap();
                toast.success(`Research paper "${payload.title}" created successfully!`, { position: "top-center" });
            }
            router.push('/superadmin/research');
        } catch (err) {
            const errorMsg = err.data?.message || err.error || (isEditMode ? "Failed to update paper." : "Failed to create paper.");
            toast.error(errorMsg, { position: "top-center" });
            console.error("Error submitting research paper form:", err);
        }
    };

    if (isFetchingData && isEditMode) {
        return (
            <div className="flex justify-center items-center py-12 min-h-[300px]">
                <PiSpinnerGap className="w-10 h-10 text-[#00906D] animate-spin" />
                <span className="ml-3 text-gray-600">Loading research paper data...</span>
            </div>
        );
    }

    if (isFetchError && isEditMode) {
        return (
            <div className="p-6 my-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200 flex flex-col items-center gap-3">
                <PiWarningCircle size={32} />
                <span>Error fetching research paper: {fetchError?.data?.message || fetchError?.error || "Unknown error"}</span>
                <button onClick={() => refetchPaperData && refetchPaperData()} className="px-4 py-1.5 text-xs bg-red-200 hover:bg-red-300 rounded">Retry</button>
                <Link href="/superadmin/research" legacyBehavior>
                    <a className="mt-2 text-xs text-blue-600 hover:underline">Back to list</a>
                </Link>
            </div>
        );
    }

    return (
        <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 p-4 md:p-6 bg-white rounded-xl shadow-xl border border-gray-200/80">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-300">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                        {isEditMode ? 'Edit Research Paper' : 'Create New Research Paper'}
                    </h1>
                    <Link href="/superadmin/research" legacyBehavior>
                        <a className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
                            <PiXCircle size={18} />
                            Cancel
                        </a>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                    <FormField name="title" label="Title" type="text" placeholder="Enter research paper title" rules={{ required: 'Title is required.' }} labelClassName="font-semibold text-gray-700" />
                    <FormField name="slug" label="Slug" type="text" placeholder="Enter slug for url" rules={{ required: 'Slug is required.' }} labelClassName="font-semibold text-gray-700" />

                    <FormField name="author" label="Author" type="text" placeholder="Enter author's name" rules={{ required: "Author's name is required." }} labelClassName="font-semibold text-gray-700" />
                    <FormField name="publicationDate" label="Publication Date" type="datepicker" open={isDateOpen} setOpen={setIsDateOpen} placeholder="Select publication date" rules={{ required: 'Publication date is required.' }} labelClassName="font-semibold text-gray-700" icon={<PiCalendarDots />} />
                    <FormField name="status" label="Status" type="select" options={statusOptions} control={control} rules={{ required: 'Status is required.' }} labelClassName="font-semibold text-gray-700" />
                    <div className="md:col-span-2">
                        <FormField name="excerpt" label="Excerpt / Short Summary" type="textarea" placeholder="Enter a brief summary (max 500 characters)" rules={{ required: 'Excerpt is required.', maxLength: { value: 500, message: 'Excerpt cannot exceed 500 characters.' } }} rows={4} labelClassName="font-semibold text-gray-700" />
                    </div>

                    <FormField
                        name="imageUrl"
                        label="Main Image URL"
                        type="text"
                        placeholder="Paste Google Drive link (e.g., /file/d/.../view) or direct image URL"
                        labelClassName="font-semibold text-gray-700"
                        subLabel="Direct image URL or Google Drive link (e.g., file/d/.../view or uc?export=view&id=...)."
                    />

                    {/* <div className="md:col-span-2">
                        <ImageUrlPreview control={control} />
                    </div> */}

                    <div className="md:col-span-2">
                        <CategoryChipInput
                            name="categoryTags"
                            control={control}
                            label="Category Tags"
                            labelClassName="font-semibold text-gray-700"
                            subLabel="Select from existing or type to add new tags. Press Enter or comma to add."
                            placeholder="Type or select categories..."
                            rules={{
                                validate: value => (Array.isArray(value) && value.length > 0) || 'At least one category tag is required.'
                            }}
                        />
                    </div>
                    
                    <div className="md:col-span-2">
                        <FormField
                            name="fullContentJson"
                            label="Full Research Content"
                            type="lexicalEditor"
                            placeholder="Write the full research paper content here..."
                            rules={{ required: 'Full content is required.' }}
                            labelClassName="font-semibold text-gray-700"
                            control={control}
                        />
                    </div>

                    <FormField name="linkedinPostUrl" label="LinkedIn Post URL (Optional)" type="text" placeholder="https://linkedin.com/post/..." rules={{ pattern: { value: /^(https?:\/\/)?(www\.)?linkedin\.com\/.*/i, message: 'Invalid LinkedIn URL.' } }} labelClassName="font-semibold text-gray-700" />

                    <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 border-t border-gray-200 pt-6 mt-2">
                        <FormField name="metaTitle" label="SEO Meta Title (Optional)" type="text" placeholder="Enter SEO title for the paper" labelClassName="font-semibold text-gray-700" />
                        <FormField name="metaKeywords" label="SEO Meta Keywords (Optional)" type="text" placeholder="e.g., risk, finance, ai" labelClassName="font-semibold text-gray-700" subLabel="Comma-separated list of keywords." />
                        <div className="md:col-span-2">
                            <FormField name="metaDescription" label="SEO Meta Description (Optional)" type="textarea" placeholder="Enter a brief SEO description (max 160 characters)" rules={{ maxLength: { value: 160, message: 'Meta description cannot exceed 160 characters.' } }} rows={2} labelClassName="font-semibold text-gray-700" />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end items-center gap-4 pt-8 border-t border-gray-300">
                    <Link href="/superadmin/research" legacyBehavior>
                        <a className="px-5 py-2.5 rounded-lg border border-gray-400 text-gray-700 text-sm font-medium hover:bg-gray-100 transition-colors">
                            Cancel
                        </a>
                    </Link>
                    <button
                        type="submit"
                        disabled={isLoadingMutation || isFetchingData}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#00906D] text-white text-sm font-semibold transition-colors hover:bg-[#007a5c] focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 disabled:opacity-70"
                    >
                        {isLoadingMutation ? (
                            <PiSpinnerGap className="animate-spin h-5 w-5" />
                        ) : (
                            <PiFloppyDisk size={18} />
                        )}
                        <span>{isEditMode ? 'Save Changes' : 'Create Paper'}</span>
                    </button>
                </div>
            </form>
        </FormProvider>
    );
};

export default ResearchFormPage;
