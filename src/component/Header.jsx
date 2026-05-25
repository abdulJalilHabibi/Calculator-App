const Header = ({ setTheme, theme, currentTheme }) => {
  return (
    <header className="flex gap-2 justify-between ">
      <div className="flex justify-center items-center">
        <p className={`font-bold ${currentTheme.headerText} text-center `}>
          calc
        </p>
      </div>
      <div className="flex items-center justify-center gap-4">
        <span className={`${currentTheme.headerText}  text-[12px]`}>THEME</span>

        <div className="flex flex-col items-center">
          <div
            className={`flex justify-between w-[60px] ${currentTheme.headerText} text-[12px] px-1 gap-`}
          >
            <span>1</span>
            <span>2</span>
            <span>3</span>
          </div>

          <div
            className={`${currentTheme.toggleBackground} w-16 sm:w-20 h-[22px] rounded-full p-[4px] relative`}
          >
            <div
              className={` ${currentTheme.toggle} w-[14px] h-[14px] rounded-full absolute top-[4px] transition-all duration-300 ${
                theme === 1
                  ? "left-[4px]"
                  : theme === 2
                    ? "left-1/2 -translate-x-1/2"
                    : "left-[calc(100%-18px)]"
              }`}
            ></div>

            <div className="flex justify-between inset-0 absolute z-10">
              <button className="flex-1" onClick={() => setTheme(1)}></button>

              <button className="flex-1" onClick={() => setTheme(2)}></button>

              <button className="flex-1" onClick={() => setTheme(3)}></button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
