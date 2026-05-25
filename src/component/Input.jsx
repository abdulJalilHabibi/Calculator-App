const Input = ({ displayNum, currentTheme }) => {
  return (
    <div>
      <input
        value={displayNum}
        readOnly
        className={`${currentTheme.screenBg} ${currentTheme.inputText} rounded-[4px] w-full h-[70px] p-[20px] mt-[8px] text-3xl`}
      />
    </div>
  );
};

export default Input;
