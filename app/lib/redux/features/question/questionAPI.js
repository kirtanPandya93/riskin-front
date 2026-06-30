// app/lib/redux/features/questions/questionsApiSlice.js
import { apiSlice } from '../api/apiSlice';

export const questionsApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // Get all questions
        getQuestions: builder.query({
            query: ({ 
                page = 1, 
                limit = 10, 
                type, 
                difficulty, 
                subject, 
                topic,
                tags,
                search,
                sortBy = 'createdAt',
                sortOrder = 'desc'
            } = {}) => {
                const params = new URLSearchParams({
                    page,
                    limit,
                    sortBy,
                    sortOrder
                });
                
                if (type) params.append('type', type);
                if (difficulty) params.append('difficulty', difficulty);
                if (subject) params.append('subject', subject);
                if (topic) params.append('topic', topic);
                if (tags) params.append('tags', tags);
                if (search) params.append('search', search);
                
                return `questions?${params.toString()}`;
            },
            providesTags: (result) =>
                result
                    ? [
                        ...result.questions.map(({ _id }) => ({ type: 'Question', id: _id })),
                        { type: 'Question', id: 'LIST' },
                    ]
                    : [{ type: 'Question', id: 'LIST' }],
        }),

        // Get single question
        getQuestionById: builder.query({
            query: (id) => `questions/${id}`,
            providesTags: (result, error, id) => [{ type: 'Question', id }],
        }),

        // Create question
        createQuestion: builder.mutation({
            query: (questionData) => ({
                url: 'questions',
                method: 'POST',
                body: questionData,
            }),
            invalidatesTags: [{ type: 'Question', id: 'LIST' }],
        }),

        // Create multiple questions (bulk)
        createBulkQuestions: builder.mutation({
            query: (questionsData) => ({
                url: 'questions/bulk',
                method: 'POST',
                body: { questions: questionsData },
            }),
            invalidatesTags: [{ type: 'Question', id: 'LIST' }],
        }),

        // Update question
        updateQuestion: builder.mutation({
            query: ({ id, ...questionData }) => ({
                url: `questions/${id}`,
                method: 'PUT',
                body: questionData,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Question', id },
                { type: 'Question', id: 'LIST' },
            ],
        }),

        // Delete question
        deleteQuestion: builder.mutation({
            query: (id) => ({
                url: `questions/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'Question', id: 'LIST' }],
        }),

        // Delete multiple questions
        deleteBulkQuestions: builder.mutation({
            query: (questionIds) => ({
                url: 'questions/bulk',
                method: 'DELETE',
                body: { questionIds },
            }),
            invalidatesTags: [{ type: 'Question', id: 'LIST' }],
        }),

        // Import questions from file
        importQuestions: builder.mutation({
            query: (formData) => ({
                url: 'questions/import',
                method: 'POST',
                body: formData,
            }),
            invalidatesTags: [{ type: 'Question', id: 'LIST' }],
        }),

        // Export questions
        exportQuestions: builder.query({
            query: ({ format = 'json', questionIds }) => ({
                url: 'questions/export',
                params: { format, questionIds: questionIds?.join(',') },
            }),
        }),

        // Get question statistics
        getQuestionStatistics: builder.query({
            query: (id) => `questions/${id}/statistics`,
            providesTags: (result, error, id) => [{ type: 'QuestionStats', id }],
        }),

        // Get subjects and topics
        getSubjectsAndTopics: builder.query({
            query: () => 'questions/subjects-topics',
            providesTags: ['SubjectsTopics'],
        }),

        // Clone question
        cloneQuestion: builder.mutation({
            query: (id) => ({
                url: `questions/${id}/clone`,
                method: 'POST',
            }),
            invalidatesTags: [{ type: 'Question', id: 'LIST' }],
        }),
    }),
});

export const {
    useGetQuestionsQuery,
    useGetQuestionByIdQuery,
    useCreateQuestionMutation,
    useCreateBulkQuestionsMutation,
    useUpdateQuestionMutation,
    useDeleteQuestionMutation,
    useDeleteBulkQuestionsMutation,
    useImportQuestionsMutation,
    useExportQuestionsQuery,
    useGetQuestionStatisticsQuery,
    useGetSubjectsAndTopicsQuery,
    useCloneQuestionMutation,
} = questionsApiSlice;