import React from 'react'
import { IoChevronDownSharp,IoChevronUp } from "react-icons/io5";

const CusButton = ({buttonName="Button", type="normal", onClickEvent, isDropdownOpen,selectedDropdown}) => {
    return ( 
        <button className={`flex flex-row cursor-pointer`} onClick={onClickEvent}>
            <div className='flex flex-row items-center gap-2 font-semibold'>
                {buttonName}
                {
                    type === "dropdown"
                    ?
                    isDropdownOpen && selectedDropdown===buttonName
                    ?
                    <IoChevronUp/>
                    :
                    <IoChevronDownSharp/>
                    :
                    <></>
                }
            </div>
        </button>
     );
}
 
export default CusButton;