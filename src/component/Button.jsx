const Button = ({ displayNum, setDispleyNum, currentTheme }) => {
  const number = [
    "7",
    "8",
    "9",
    "DEL",
    "4",
    "5",
    "6",
    "+",
    "1",
    "2",
    "3",
    "-",
    ".",
    "0",
    "/",
    "x",
    "RESET",
    "=",
  ];

  function handleClick(value) {
    if (value === "RESET") {
      setDispleyNum("");
    } else if (value === "=") {
      const result = eval(displayNum.replace(/x/g, "*"));
      setDispleyNum(result.toString());
    } else if (value === "DEL") {
      setDispleyNum((prev) => prev.slice(0, -1));
    } else {
      setDispleyNum((prev) => prev + value);
    }
  }

  return (
    <div
      className={`${currentTheme.keypadBg} gap-3 grid grid-cols-4 mt-[20px] font-bold rounded-[4px] p-[20px]`}
    >
      {number.map((btn) => {
        return (
          <button
            key={btn}
            onClick={() => handleClick(btn)}
            className={`text-center w-full px-[4px] py-[2px] rounded-[6px]  ${
              btn === "="
                ? `${currentTheme.equality}  col-span-2 text-white`
                : btn === "DEL"
                  ? `${currentTheme.delColor} text-white`
                  : btn === "RESET"
                    ? `${currentTheme.delColor} col-span-2 text-white font-bold`
                    : `${currentTheme.btnBackgroundColor} ${currentTheme.btnColor}`
            }`}
          >
            {btn}
          </button>
        );
      })}
    </div>
  );
};

export default Button;
