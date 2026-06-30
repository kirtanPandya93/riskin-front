import React from 'react'
import LessonEditForm from './builderTypes/lessonContentBuilder';
import QuickTestBuilder from './builderTypes/quickTestBuilder';
import AssignmentBuilder from './builderTypes/assignmentBuilder';

const CourseBuilderType = ({ type, setViewMode }) => {
    return (
        <div className='flex flex-row w-[100%]'>
            {
                type === "lesson"
                    ?
                    <LessonEditForm
                    setViewMode={setViewMode}
                    />
                    :
                    type === "quiz"
                        ?
                        <QuickTestBuilder
                        setViewMode={setViewMode}
                        />
                        :
                        type === "assignment"
                            ?
                            <AssignmentBuilder
                            setViewMode={setViewMode}
                            />
                            :
                            <></>
            }
        </div>
    );
}

export default CourseBuilderType;