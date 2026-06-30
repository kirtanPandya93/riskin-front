import React from 'react'
import ProfileDashboard from './subSubComponent/profileDashboard';
import MyProfile from './subSubComponent/myProfile';
import EnrolledCourses from './subSubComponent/enrolledCourses';
import QuizAttempts from './subSubComponent/quizAttempts';
import OrderHistory from './subSubComponent/orderHistory';
import Wishlist from './subSubComponent/wishlist';
import MyTestSeries from './subSubComponent/instructor/myTestSeries';
import InstructorCoursesTable from './subSubComponent/instructor/InstructorCoursesTable';

const ProfileSidebarContent = ({currentSeletedSetting}) => {
    return ( 
        <div className='flex flex-col w-[80%]   '>
            {
                currentSeletedSetting === "Dashboard"
                ?
                <ProfileDashboard/>
                :
                currentSeletedSetting === "My Profile"
                ?
                <MyProfile/>
                :
                currentSeletedSetting === "Enrolled Courses"
                ?
                <EnrolledCourses/>
                :
                currentSeletedSetting === "My Quiz Attempt"
                ?
                <QuizAttempts/>
                :
                currentSeletedSetting === "Order History"
                ?
                <OrderHistory/>
                :
                currentSeletedSetting === "Wishlist"
                ?
                <Wishlist/>
                :
                currentSeletedSetting === "My Courses"
                ?
                <InstructorCoursesTable/>
                :
                currentSeletedSetting === "My Test Series"
                ?
                <MyTestSeries/>
                :
                <></>

            }
        </div>
     );
}
 
export default ProfileSidebarContent;