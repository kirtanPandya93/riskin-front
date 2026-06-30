const SwitchInput = ({ field, isDisabled }) => {
    const isChecked = field.value === true;

    const toggleSwitch = () => {
        if (!isDisabled) {
            field.onChange(!isChecked); 
        }
    };

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isChecked}
            onClick={toggleSwitch}
            className={`relative inline-flex items-center h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 ${isChecked ? 'bg-[#00906D]' : 'bg-gray-200'
                } ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={isDisabled}
        >
            <span
                aria-hidden="true"
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${isChecked ? 'translate-x-5' : 'translate-x-0'
                    }`}
            />
        </button>
    );
};
export default SwitchInput;